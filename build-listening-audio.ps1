$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech

$listeningJson = node -e "global.window = {}; require(process.argv[1]); console.log(JSON.stringify(window.SHIJI_LISTENING_CATALOG))" (Join-Path $PSScriptRoot 'listening-data.js')
if ($LASTEXITCODE -ne 0) { throw 'Could not read listening-data.js' }
$listeningMaterials = ConvertFrom-Json -InputObject ($listeningJson -join "`n")
$listeningDir = Join-Path $PSScriptRoot 'audio'
New-Item -ItemType Directory -Path $listeningDir -Force | Out-Null
$listeningSynth = [System.Speech.Synthesis.SpeechSynthesizer]::new()
try {
    $listeningSynth.SelectVoiceByHints(
        [System.Speech.Synthesis.VoiceGender]::NotSet, [System.Speech.Synthesis.VoiceAge]::NotSet,
        0, [cultureinfo]'en-US'
    )
    $listeningSynth.Rate = -1
    $listeningFormat = [System.Speech.AudioFormat.SpeechAudioFormatInfo]::new(
        16000, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono
    )
    foreach ($listeningMaterial in $listeningMaterials) {
        $listeningFile = Split-Path -Leaf $listeningMaterial.audio
        if ($listeningFile -notmatch '^[a-z0-9-]+\.wav$') { throw "Invalid audio filename: $listeningFile" }
        $listeningSynth.SetOutputToWaveFile((Join-Path $listeningDir $listeningFile), $listeningFormat)
        $listeningSynth.Speak($listeningMaterial.text)
        $listeningSynth.SetOutputToNull()
    }
} finally {
    $listeningSynth.Dispose()
}
