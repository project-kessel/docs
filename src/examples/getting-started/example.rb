#!/usr/bin/env ruby
# frozen_string_literal: true

require 'kessel-sdk'

include Kessel::Inventory::V1beta2
include Kessel::GRPC

# region setup
# For insecure local development:
client = KesselInventoryService::ClientBuilder.new(ENV.fetch('KESSEL_ENDPOINT', 'localhost:9081'))
                                              .insecure
                                              .build
# endregion

# region check
subject_reference = SubjectReference.new(
  resource: ResourceReference.new(
    reporter: ReporterReference.new(type: 'rbac'),
    resource_id: 'sarah',
    resource_type: 'principal'
  )
)
resource = ResourceReference.new(
  reporter: ReporterReference.new(type: 'drive'),
  resource_id: 'doc-123',
  resource_type: 'document'
)

begin
  response = client.check_for_update(
    CheckForUpdateRequest.new(
      object: resource,
      relation: 'view',
      subject: subject_reference
    )
  )
  puts response.allowed
rescue => e
  abort "#{e.class}: #{e.message}"
end
# endregion
