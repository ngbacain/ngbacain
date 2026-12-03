$env:ROUTER_HOST='10.10.1.1'
$env:ROUTER_USER='dashboard'
$env:ROUTER_PASS='k050ngin'
 
$env:OMADA_URL='https://10.10.1.6:443'
$env:OMADA_ID='36e13a0d7279950542db0b951a4d0e96'
$env:OMADA_CLIENT_ID='6bcbee126fb64913bec7e9aa37b24dab'
$env:OMADA_CLIENT_SECRET='42055d36cacc4aed992adef89437dfba'
 
# Switch MikroTik (aktifkan service www dan buat user baca-saja di switch)
$env:SWITCH_HOST='10.10.1.2'
$env:SWITCH_USER='dashboard'
$env:SWITCH_PASS='k050ngin'
 
# Synology NAS (SNMP v2c; enable it in DSM: Control Panel > Terminal & SNMP)
$env:NAS_HOST='10.10.1.78'
$env:NAS_COMMUNITY='orins-nas'

# Switch HPE (SNMP v2c; enable SNMP on the switch)
$env:HPE_HOST='10.10.1.3'
$env:HPE_COMMUNITY='orins-switch'

# DSM Web API: size of each shared folder (a dedicated DSM account in the administrators group; 2-step verification off)
$env:DSM_URL='https://10.10.1.78:5001'
$env:DSM_USER='pistachio'
$env:DSM_PASS='k050ngiN!'

Set-Location $PSScriptRoot
py server.py