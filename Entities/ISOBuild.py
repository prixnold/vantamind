{
  "name": "ISOBuild",
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "description": "ISO name"
    },
    "description": {
      "type": "string",
      "description": "ISO description"
    },
    "base_system": {
      "type": "string",
      "enum": [
        "lfs",
        "ubuntu",
        "debian",
        "arch",
        "fedora",
        "custom"
      ],
      "default": "lfs"
    },
    "kernel_version": {
      "type": "string",
      "default": "6.8"
    },
    "desktop_environment": {
      "type": "string",
      "enum": [
        "gnome",
        "kde",
        "xfce",
        "lxde",
        "custom"
      ],
      "default": "gnome"
    },
    "packages": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "build_status": {
      "type": "string",
      "enum": [
        "pending",
        "building",
        "completed",
        "failed"
      ],
      "default": "pending"
    },
    "build_progress": {
      "type": "number",
      "default": 0
    },
    "iso_size": {
      "type": "string"
    },
    "download_url": {
      "type": "string"
    },
    "direct_download_url": {
      "type": "string"
    },
    "checksum": {
      "type": "string"
    },
    "build_log": {
      "type": "string"
    },
    "build_id": {
      "type": "string"
    }
  },
  "required": [
    "name",
    "description"
  ]
}