$(function() {
    function M117PopUpViewModel(parameters) {
        var self = this;
		
		self.settingsViewModel = parameters[0];
		
		self.autoClose = ko.observable();
		self.enableSpeech = ko.observable();
		self.speechVoice = ko.observable();
		self.speechVolume = ko.observable();
		self.speechPitch = ko.observable();
		self.speechRate = ko.observable();
		self.voices = ko.observableArray();
		self.speechEnabledBrowser = ko.observable();
		self.msgType = ko.observable();
		self.msgTypes = ko.observableArray([{
						name : 'Notice',
						value : 'notice'
					}, {
						name : 'Error',
						value : 'error'
					}, {
						name : 'Info',
						value : 'info'
					}, {
						name : 'Success',
						value : 'success'
					}, {
						name : 'Disabled',
						value : 'disabled'
					}
				]);

		self.onDataUpdaterPluginMessage = function(plugin, data) {
            if (plugin != "M117PopUp") {
				// console.log('Ignoring '+plugin);
                return;
            }
			
			if(data.type == "popup") {
				// console.log(data.msg);
				if(self.settingsViewModel.settings.plugins.M117PopUp.msgType() != "disabled"){
					new PNotify({
						title: 'M117 Pop Up Message',
						title_escape: true,
						text: data.msg,
						text_escape: true,
						type: self.settingsViewModel.settings.plugins.M117PopUp.msgType(),
						hide: self.settingsViewModel.settings.plugins.M117PopUp.autoClose()
						});
				}
				if(self.enableSpeech() && ('speechSynthesis' in window)){
					var msg = new SpeechSynthesisUtterance(data.msg);
					msg.volume = self.settingsViewModel.settings.plugins.M117PopUp.speechVolume();
					msg.pitch = self.settingsViewModel.settings.plugins.M117PopUp.speechPitch();
					msg.rate = self.settingsViewModel.settings.plugins.M117PopUp.speechRate();
					msg.voice = speechSynthesis.getVoices().filter(function(voice){return voice.name == self.settingsViewModel.settings.plugins.M117PopUp.speechVoice(); })[0];
					speechSynthesis.cancel();
					speechSynthesis.speak(msg);
				}
			}
		}
		
		self.onBeforeBinding = function() {
            self.msgType(self.settingsViewModel.settings.plugins.M117PopUp.msgType());
            self.autoClose(self.settingsViewModel.settings.plugins.M117PopUp.autoClose());
			self.enableSpeech(self.settingsViewModel.settings.plugins.M117PopUp.enableSpeech());
			self.speechVoice(self.settingsViewModel.settings.plugins.M117PopUp.speechVoice());
			self.speechVolume(self.settingsViewModel.settings.plugins.M117PopUp.speechVolume());
			self.speechPitch(self.settingsViewModel.settings.plugins.M117PopUp.speechPitch());
			self.speechRate(self.settingsViewModel.settings.plugins.M117PopUp.speechRate());
        }
		
		self.onEventSettingsUpdated = function (payload) {            
            self.msgType = self.settingsViewModel.settings.plugins.M117PopUp.msgType();
            self.autoClose = self.settingsViewModel.settings.plugins.M117PopUp.autoClose();
			self.enableSpeech(self.settingsViewModel.settings.plugins.M117PopUp.enableSpeech());
			self.speechVoice(self.settingsViewModel.settings.plugins.M117PopUp.speechVoice());
			self.speechVolume(self.settingsViewModel.settings.plugins.M117PopUp.speechVolume());
			self.speechPitch(self.settingsViewModel.settings.plugins.M117PopUp.speechPitch());
			self.speechRate(self.settingsViewModel.settings.plugins.M117PopUp.speechRate());
        }
		
		self.testPopUp = function(data) {
			self.onDataUpdaterPluginMessage("M117PopUp", {'msg':'M117 Pop up message example.','type':'popup'});
		}
			
		speechSynthesis.onvoiceschanged = function(e) {
			if (self.voices().length > 0)
				return;
			var voicenames = speechSynthesis.getVoices();
			voicenames.forEach(function(voice, i) {
				self.voices.push({'name':voice.name,'value':voice.name})
				});
		};
    }

    OCTOPRINT_VIEWMODELS.push({
		construct: M117PopUpViewModel,
		dependencies: ["settingsViewModel"],
		elements: ["#settings_plugin_M117PopUp_form"]
	});
});