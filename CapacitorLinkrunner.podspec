require 'json'

package = JSON.parse(File.read(File.join(__dir__, 'package.json')))

Pod::Spec.new do |s|
  s.name = 'CapacitorLinkrunner'
  s.version = package['version']
  s.summary = package['description']
  s.license = package['license']
  s.homepage = package['repository']['url']
  s.author = package['author']
  s.source = { :git => package['repository']['url'], :tag => s.version.to_s }
  s.source_files = 'ios/Sources/**/*.{swift,h,m,c,cc,mm,cpp}', 'ios/LinkrunnerKit/*.swift'
  s.resource_bundles = { 'CapacitorLinkrunner_LinkrunnerKitPrivacy' => ['ios/LinkrunnerKit/PrivacyInfo.xcprivacy'] }
  s.frameworks = 'Foundation', 'UIKit', 'Network'
  s.libraries = 'sqlite3'
  s.ios.deployment_target = '15.0'
  s.dependency 'Capacitor'
  s.swift_version = '5.1'
  s.pod_target_xcconfig = {
    'SWIFT_ACTIVE_COMPILATION_CONDITIONS' => '$(inherited) LINKRUNNER_VENDORED',
    'SWIFT_OPTIMIZATION_LEVEL' => '-Osize'
  }
end
