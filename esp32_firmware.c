#include <stdio.h>
#include <string.h>
#include <stdlib.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "esp_wifi.h"
#include "esp_event.h"
#include "nvs_flash.h"
#include "esp_netif.h"
#include "esp_http_server.h"
#include "cJSON.h" // Requires the cJSON component in ESP-IDF

// Replace with your network credentials
#define WIFI_SSID "YOUR_WIFI_NAME"
#define WIFI_PASS "YOUR_WIFI_PASSWORD"

/* 
 * Mock function to read sensor data. 
 * In a real application, you would use the ADC (Analog-to-Digital Converter) API
 * or I2C/SPI APIs to read actual physical sensors.
 */
void read_sensors(float *temp, int *tds, float *pressure, float *depth, int *battery) {
    // Generate some fake variation for demonstration
    *temp = 24.5 + ((float)(rand() % 10) / 10.0);
    *tds = 140 + (rand() % 20);
    *pressure = 42.0 + ((float)(rand() % 5) / 10.0);
    *depth = 85.0;
    *battery = 92 - (rand() % 2); 
}

/* 
 * HTTP GET handler for the /api/water-data endpoint
 */
static esp_err_t water_data_get_handler(httpd_req_t *req) {
    float temp, pressure, depth;
    int tds, battery;
    
    // Read hardware sensors
    read_sensors(&temp, &tds, &pressure, &depth, &battery);

    // Create JSON response using cJSON
    cJSON *root = cJSON_CreateObject();
    cJSON_AddNumberToObject(root, "temperature", temp);
    cJSON_AddNumberToObject(root, "tds", tds);
    cJSON_AddNumberToObject(root, "pressure", pressure);
    cJSON_AddNumberToObject(root, "depth", depth);
    cJSON_AddNumberToObject(root, "battery", battery);

    // Convert JSON object to a string
    const char *sys_info = cJSON_PrintUnformatted(root);
    
    // Set CORS Header so the React App can access the data from a different port/IP
    httpd_resp_set_hdr(req, "Access-Control-Allow-Origin", "*");
    
    // Set response type to JSON
    httpd_resp_set_type(req, "application/json");
    
    // Send the JSON string as the HTTP response
    httpd_resp_send(req, sys_info, strlen(sys_info));

    // Cleanup memory
    free((void *)sys_info);
    cJSON_Delete(root);

    return ESP_OK;
}

/* 
 * URI Routing Definitions
 */
static const httpd_uri_t water_data_uri = {
    .uri       = "/api/water-data",
    .method    = HTTP_GET,
    .handler   = water_data_get_handler,
    .user_ctx  = NULL
};

/* 
 * Start the Web Server
 */
static httpd_handle_t start_webserver(void) {
    httpd_handle_t server = NULL;
    httpd_config_t config = HTTPD_DEFAULT_CONFIG();
    // Use port 80 for standard HTTP
    config.server_port = 80;

    printf("Starting server on port: '%d'\n", config.server_port);
    if (httpd_start(&server, &config) == ESP_OK) {
        // Register the URI handler
        httpd_register_uri_handler(server, &water_data_uri);
        return server;
    }

    printf("Error starting server!\n");
    return NULL;
}

/* 
 * Helper function to handle Wi-Fi events (connecting, disconnecting, getting IP)
 */
static void wifi_event_handler(void* arg, esp_event_base_t event_base, int32_t event_id, void* event_data) {
    if (event_base == WIFI_EVENT && event_id == WIFI_EVENT_STA_START) {
        esp_wifi_connect();
    } else if (event_base == WIFI_EVENT && event_id == WIFI_EVENT_STA_DISCONNECTED) {
        esp_wifi_connect();
        printf("Retrying connection to Wi-Fi...\n");
    } else if (event_base == IP_EVENT && event_id == IP_EVENT_STA_GOT_IP) {
        ip_event_got_ip_t* event = (ip_event_got_ip_t*) event_data;
        printf("Connected! ESP32 IP Address: " IPSTR "\n", IP2STR(&event->ip_info.ip));
    }
}

/* 
 * Wi-Fi Initialization
 */
void wifi_init_sta(void) {
    esp_netif_init();
    esp_event_loop_create_default();
    esp_netif_create_default_wifi_sta();

    wifi_init_config_t cfg = WIFI_INIT_CONFIG_DEFAULT();
    esp_wifi_init(&cfg);

    esp_event_handler_instance_register(WIFI_EVENT, ESP_EVENT_ANY_ID, &wifi_event_handler, NULL, NULL);
    esp_event_handler_instance_register(IP_EVENT, IP_EVENT_STA_GOT_IP, &wifi_event_handler, NULL, NULL);

    wifi_config_t wifi_config = {
        .sta = {
            .ssid = WIFI_SSID,
            .password = WIFI_PASS,
            // Authmode threshold
            .threshold.authmode = WIFI_AUTH_WPA2_PSK,
        },
    };
    
    esp_wifi_set_mode(WIFI_MODE_STA);
    esp_wifi_set_config(WIFI_IF_STA, &wifi_config);
    esp_wifi_start();
}

/* 
 * Application Entry Point (Main Function)
 */
void app_main(void) {
    // 1. Initialize Non-Volatile Storage (required for Wi-Fi)
    esp_err_t ret = nvs_flash_init();
    if (ret == ESP_ERR_NVS_NO_FREE_PAGES || ret == ESP_ERR_NVS_NEW_VERSION_FOUND) {
        ESP_ERROR_CHECK(nvs_flash_erase());
        ret = nvs_flash_init();
    }
    ESP_ERROR_CHECK(ret);

    // 2. Initialize Wi-Fi
    printf("Connecting to Wi-Fi network: %s\n", WIFI_SSID);
    wifi_init_sta();

    // 3. Allow some time to connect before starting the server
    vTaskDelay(5000 / portTICK_PERIOD_MS);

    // 4. Start the HTTP Web Server
    start_webserver();
    
    // The main task can now sleep or handle other hardware duties 
    // while the web server runs on an independent FreeRTOS task.
    while(1) {
        vTaskDelay(10000 / portTICK_PERIOD_MS);
    }
}
