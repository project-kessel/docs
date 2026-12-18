#!/usr/bin/env bash
# Plaintext is for local development only.
# region check
grpcurl -plaintext -d '{
  "object": {
    "resourceType": "document", "resourceId": "doc-123", "reporter": {"type": "drive"}
  },
  "relation": "view",
  "subject": {
    "resource": {
      "resourceType": "principal", "resourceId": "sarah", "reporter": {"type": "rbac"}
    }
  }
}' localhost:9081 kessel.inventory.v1beta2.KesselInventoryService.CheckForUpdate
# endregion
