{
  "name": "Command",
  "type": "object",
  "properties": {
    "command": {
      "type": "string",
      "description": "The command executed"
    },
    "description": {
      "type": "string",
      "description": "What the command does"
    },
    "category": {
      "type": "string",
      "enum": [
        "generation",
        "code",
        "search",
        "analysis",
        "creative",
        "system"
      ],
      "default": "generation"
    },
    "usage_count": {
      "type": "number",
      "default": 0
    },
    "success_rate": {
      "type": "number",
      "default": 1
    }
  },
  "required": [
    "command",
    "description"
  ]
}