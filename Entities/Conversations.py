{
  "name": "Conversation",
  "type": "object",
  "properties": {
    "title": {
      "type": "string",
      "description": "Conversation title"
    },
    "messages": {
      "type": "array",
      "description": "Array of messages in the conversation",
      "items": {
        "type": "object",
        "properties": {
          "role": {
            "type": "string",
            "enum": [
              "user",
              "assistant"
            ]
          },
          "content": {
            "type": "string"
          },
          "timestamp": {
            "type": "string",
            "format": "date-time"
          },
          "type": {
            "type": "string",
            "enum": [
              "text",
              "image",
              "code",
              "command",
              "iso",
              "linux_command",
              "video",
              "app",
              "executable"
            ],
            "default": "text"
          },
          "metadata": {
            "type": "object",
            "properties": {
              "command": {
                "type": "string"
              },
              "model": {
                "type": "string"
              },
              "tokens": {
                "type": "number"
              },
              "generated_image": {
                "type": "string"
              },
              "generated_video": {
                "type": "string"
              },
              "video_specs": {
                "type": "object"
              },
              "linux_commands": {
                "type": "array"
              },
              "iso_build": {
                "type": "object"
              },
              "preview_html": {
                "type": "string"
              },
              "app_files": {
                "type": "array"
              },
              "executable_url": {
                "type": "string"
              },
              "has_preview": {
                "type": "boolean"
              }
            }
          }
        }
      }
    },
    "model": {
      "type": "string",
      "enum": [
        "vantamind-unlimited",
        "vantamind-system",
        "vantamind-builder",
        "shadowshell-integrated",
        "linux-admin"
      ],
      "default": "vantamind-unlimited"
    },
    "tags": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  },
  "required": [
    "title",
    "messages"
  ]
}