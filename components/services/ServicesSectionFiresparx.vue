<template>
  <!-- HERO -->
  <section class="min-h-[calc(100vh-75px)] flex items-center justify-center relative overflow-hidden">
    <div class="absolute inset-0" />
    <div class="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
      <div class="h-full w-full" style="background-image: radial-gradient(circle, #000 1px, transparent 1px); background-size: 30px 30px;" />
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-6  text-center">
      <h1 class="text-5xl md:text-7xl font-bold mb-6">
        <span class="text-gray-900 dark:text-white">FIRESPARX</span>
        <br>
        <span class="bg-gradient-to-r from-my-red-500 to-orange-600 bg-clip-text text-transparent">SERVICES</span>
      </h1>

      <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
        Comprehensive fire safety solutions designed to protect lives and assets with cutting-edge technology and expert installation.
      </p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <UButton
          size="xl"
          class="bg-my-red-500 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          @click="navigateTo('/contact')"
        >
          Get Free Quote
          <UIcon name="i-heroicons-arrow-right" class="w-5 h-5 ml-2" />
        </UButton>

        <UButton
          variant="outline"
          size="xl"
          class="border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300"
          @click="scrollToServices"
        >
          Explore Services
        </UButton>
      </div>
    </div>

    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 animate-bounce">
      <UIcon name="i-heroicons-chevron-down" class="w-6 h-6" />
    </div>
  </section>

  <!-- DIVIDER -->
  <div class="h-0.5 w-100 m-auto bg-my-red-500"></div>

  <!-- SECTION 1: WIRELESS FIRE DETECTION -->
  <section id="services" class=" sm:py-24">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Wireless Fire Detection & Smoke Alarms
          </h2>
          <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
            At Firesparx, we offer professional installation and support services for Taurus Wireless Smoke Detection systems. These advanced systems use wireless technology to detect the presence of smoke and alert building occupants of a potential fire, helping to ensure the safety and timely evacuation of the premises.
          </p>
          <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Our team of experienced technicians is trained in the installation and maintenance of Taurus systems and can work with you to design and install a customized smoke detection solution that meets the specific needs of your building.
          </p>
          <p class="text-lg text-gray-600 dark:text-gray-400 mb-8">
            In addition to installation, we also offer ongoing maintenance and support to ensure that your Taurus Wireless Smoke Detection system is always in optimal working condition. Our team is dedicated to providing the highest level of service and support to help protect your building and its occupants.
          </p>
        
        </div>
        
        <div class="order-first lg:order-last">
          <img
            class="rounded-xl shadow-xl w-full h-auto object-cover"
            src="/assets/firesparxservice1.png"
            alt="Wireless Fire Detection System"
          >
        </div>
      </div>
    </div>
  </section>

  <!-- DIVIDER -->
  <div class="h-0.5 w-100 m-auto bg-my-red-500"></div>

  <!-- SECTION 2: KEY FEATURES -->
  <section class=" sm:py-24 dark:bg-gray-900/20">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">Key Features</h2>
        <p class="text-lg text-gray-600 dark:text-gray-400">Advanced technology specifications for maximum protection</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="bg-white dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 bg-my-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
            <UIcon name="i-heroicons-signal" class="w-6 h-6 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Seamless Integration</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm">Seamless combination with the Fusion Fire panel range</p>
        </div>

        <div class="bg-white dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 bg-my-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
            <UIcon name="i-heroicons-wifi" class="w-6 h-6 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">60 Communication Channels</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm">Infrastructure and field devices communication</p>
        </div>

        <div class="bg-white dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 bg-my-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
            <UIcon name="i-heroicons-building-office" class="w-6 h-6 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Scalable Architecture</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm">Easy to expand from single loop to multiple systems</p>
        </div>

        <div class="bg-white dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 bg-my-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
            <UIcon name="i-heroicons-cpu-chip" class="w-6 h-6 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Up to 6 Translators</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm">Per loop with 128 devices per wireless Translator</p>
        </div>

        <div class="bg-white dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 bg-my-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
            <UIcon name="i-heroicons-battery-100" class="w-6 h-6 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Long Battery Life</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm">10 year battery life on inputs, 5 years on outputs</p>
        </div>

        <div class="bg-white dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 bg-my-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
            <UIcon name="i-heroicons-arrows-pointing-out" class="w-6 h-6 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Extended Range</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm">Over 1km range with 8 expansion hops</p>
        </div>

        <div class="bg-white dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 bg-my-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
            <UIcon name="i-heroicons-shield-check" class="w-6 h-6 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Dual Channel Redundancy</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm">Enhanced reliability and fail-safe operation</p>
        </div>

        <div class="bg-white dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 bg-my-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
            <UIcon name="i-heroicons-bolt" class="w-6 h-6 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Superior Energy Management</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm">Using standard CR123A lithium batteries</p>
        </div>

        <div class="bg-white dark:bg-gray-900/50 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 bg-my-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
            <UIcon name="i-heroicons-computer-desktop" class="w-6 h-6 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">User-Friendly Software</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm">For survey, installation, commissioning and maintenance</p>
        </div>
      </div>
    </div>
  </section>

  <!-- DIVIDER -->
  <div class="h-0.5 w-100 m-auto bg-my-red-500"></div>

  <!-- SECTION 3: MAIN SERVICES -->
  <section class="pt-20">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Core Services</h2>
        <p class="text-lg text-gray-600 dark:text-gray-400">Comprehensive fire protection solutions for every need</p>
      </div>

      <!-- Service 1: Smoke Detection & EWIS -->
      <div class="mb-20">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div class="flex items-center mb-6">
              <div class="w-16 h-16 bg-my-red-100 dark:bg-red-900/20 rounded-xl flex items-center justify-center mr-4">
                <UIcon name="i-heroicons-bell-alert-solid" class="w-8 h-8 text-my-red-600 dark:text-red-400" />
              </div>
              <h3 class="text-3xl font-bold text-gray-900 dark:text-white">Smoke Detection & Emergency Warning Intercom System</h3>
            </div>
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Our fire alarm systems are designed to detect and alert building occupants of a potential fire, helping to ensure the safety and timely evacuation of the premises. Our EWIS (Emergency Warning & Intercommunication Systems) provide a means of communication during an emergency, ensuring that all building occupants are informed and able to follow proper protocols.
            </p>
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-8">
              In addition to installation, we also offer ongoing maintenance and support for your fire safety system to ensure it is always in optimal working condition. Our team is dedicated to providing the highest level of service and support to help protect your building and its occupants.
            </p>
          </div>
          <div class="bg-gradient-to-br from-my-red-100 to-my-red-200 dark:from-red-900/10 dark:to-orange-900/10 rounded-2xl p-8 border border-red-100 dark:border-red-800/30">
            <div class="text-center">
              <UIcon name="i-heroicons-bell-alert-solid" class="w-24 h-24 text-my-red-500 mx-auto mb-4" />
              <h4 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Advanced Detection Technology</h4>
              <div class="grid grid-cols-2 gap-4 text-sm">
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">Early Detection</span>
                </div>
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">Voice Evacuation</span>
                </div>
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">24/7 Monitoring</span>
                </div>
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">EWIS Integration</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Service 2: Aspirating Smoke Detection -->
      <div class="mb-20">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/10 dark:to-cyan-900/10 rounded-2xl p-8 border border-blue-100 dark:border-blue-800/30">
            <div class="text-center">
              <UIcon name="i-heroicons-eye" class="w-24 h-24 text-blue-500 mx-auto mb-4" />
              <h4 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">MASD Technology</h4>
              <div class="grid grid-cols-2 gap-4 text-sm">
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">Early Stage Detection</span>
                </div>
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">Reduced False Alarms</span>
                </div>
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">Challenging Environments</span>
                </div>
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">Custom Solutions</span>
                </div>
              </div>
            </div>
          </div>
          <div class="order-first lg:order-last">
            <div class="flex items-center mb-6">
              <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mr-4">
                <UIcon name="i-heroicons-eye" class="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 class="text-3xl font-bold text-gray-900 dark:text-white">Aspirating Smoke Detection</h3>
            </div>
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
              MASD systems offer several advantages over traditional smoke detection systems, including the ability to detect smoke at an early stage of a fire, reduced false alarms, and the ability to function in challenging environments such as dirty or dusty areas.
            </p>
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Our team of experienced technicians is trained in the installation and maintenance of MASD systems and can work with you to design and install a customized solution that meets the specific needs of your building. In addition to installation, we also offer ongoing maintenance and support to ensure that your MASD system is always in optimal working condition.
            </p>

          </div>
        </div>
      </div>

      <!-- Service 3: Gaseous Suppression -->
      <div class="mb-20">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div class="flex items-center mb-6">
              <div class="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center mr-4">
                <UIcon name="i-heroicons-cloud" class="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 class="text-3xl font-bold text-gray-900 dark:text-white">Gaseous Suppression System</h3>
            </div>
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Gas suppression systems are designed to quickly and effectively detect and suppress fires by releasing a specially-formulated gas into the protected area. These systems can be used in a variety of settings, including server rooms, data centers, and other critical environments where the use of traditional fire suppression methods is not possible or practical.
            </p>
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-8">
              In addition to installation, we also offer ongoing maintenance and support to ensure that your gas suppression system is always in optimal working condition. Our team is dedicated to providing the highest level of service and support to help protect your building and its occupants.
            </p>
          </div>
          <div class="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 rounded-2xl p-8 border border-green-100 dark:border-green-800/30">
            <div class="text-center">
              <UIcon name="i-heroicons-cloud" class="w-24 h-24 text-green-500 mx-auto mb-4" />
              <h4 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Critical Environment Protection</h4>
              <div class="grid grid-cols-2 gap-4 text-sm">
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">Server Rooms</span>
                </div>
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">Data Centers</span>
                </div>
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">Quick Response</span>
                </div>
                <div class="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3">
                  <span class="font-medium text-gray-900 dark:text-white">Clean Agent</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- DIVIDER -->
  <div class="h-0.5 w-100 m-auto bg-my-red-500"></div>

  <!-- SECTION 4: ADDITIONAL SERVICES -->
  <section class=" sm:py-24  dark:bg-gray-900/20">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">Professional Services</h2>
        <p class="text-lg text-gray-600 dark:text-gray-400">Complete lifecycle support for your fire safety systems</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Drafting -->
        <div class="bg-white dark:bg-gray-900/50 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-purple-500 dark:hover:border-purple-600 transform hover:-translate-y-2 transition-all duration-300">
          <div class="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center mb-6">
            <UIcon name="i-heroicons-pencil-square" class="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Drafting</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            Our organization delivers professional fire detection drafting services to help ensure that your building is protected to the highest standards. Our team of experienced designers is skilled in creating detailed and accurate drawings that clearly depict the layout and components of your fire safety system.
          </p>
          <div class="space-y-2 mb-6">
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Floor plans & wiring diagrams
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Latest software & technologies
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Technical drawings for all systems
            </div>
          </div>
          <UButton
            size="sm"
            variant="soft"
            class="w-full"
          >
            Request Drafting Service
          </UButton>
        </div>

        <!-- Commissioning -->
        <div class="bg-white dark:bg-gray-900/50 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-indigo-500 dark:hover:border-indigo-600 transform hover:-translate-y-2 transition-all duration-300">
          <div class="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/20 rounded-xl flex items-center justify-center mb-6">
            <UIcon name="i-heroicons-clipboard-document-check" class="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Commissioning</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            We are dedicated to providing the highest quality fire alarm services in accordance with industry standards. Our commissioning process is designed to ensure that your fire safety system is installed and functioning properly to provide maximum protection.
          </p>
          <div class="space-y-2 mb-6">
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              AS1670.1, AS1670.4, AS1668 compliance
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Thorough testing & evaluation
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Detailed commissioning reports
            </div>
          </div>
          <UButton
            size="sm"
            variant="soft"
            class="w-full"
          >
            Schedule Commissioning
          </UButton>
        </div>

        <!-- Service & Maintenance -->
        <div class="bg-white dark:bg-gray-900/50 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-orange-500 dark:hover:border-orange-600 transform hover:-translate-y-2 transition-all duration-300">
          <div class="w-16 h-16 bg-orange-100 dark:bg-orange-900/20 rounded-xl flex items-center justify-center mb-6">
            <UIcon name="i-heroicons-wrench-screwdriver" class="w-8 h-8 text-orange-600 dark:text-orange-400" />
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Service & Maintenance</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            Our company grants comprehensive services and maintenance plans to help ensure the optimal performance of your fire safety system. Our team of experienced technicians is trained to work with a variety of systems and is committed to providing the highest level of service and support.
          </p>
          <div class="space-y-2 mb-6">
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Annual maintenance contracts
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              24-hour breakdown service
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Australian standards compliance
            </div>
          </div>
          <UButton
            size="sm"
            variant="soft"
            class="w-full"
          >
            Get Maintenance Plan
          </UButton>
        </div>

        <!-- Upgrades & Replacements -->
        <div class="bg-white dark:bg-gray-900/50 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-teal-500 dark:hover:border-teal-600 transform hover:-translate-y-2 transition-all duration-300">
          <div class="w-16 h-16 bg-teal-100 dark:bg-teal-900/20 rounded-xl flex items-center justify-center mb-6">
            <UIcon name="i-heroicons-arrow-path" class="w-8 h-8 text-teal-600 dark:text-teal-400" />
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Upgrades & Replacements</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            We provide professional system upgrade services, including the replacement of Fire Indicator Panels (FIPs). Our team of experienced technicians can work with you to assess your current fire safety system and identify any areas that may need upgrading.
          </p>
          <div class="space-y-2 mb-6">
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Fire Indicator Panel replacements
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              System expansions
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Technology integration
            </div>
          </div>
          <UButton
            size="sm"
            variant="soft"
            class="w-full"
          >
            Assess My System
          </UButton>
        </div>

        <!-- Consulting Services -->
        <div class="bg-white dark:bg-gray-900/50 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-pink-500 dark:hover:border-pink-600 transform hover:-translate-y-2 transition-all duration-300">
          <div class="w-16 h-16 bg-pink-100 dark:bg-pink-900/20 rounded-xl flex items-center justify-center mb-6">
            <UIcon name="i-heroicons-light-bulb" class="w-8 h-8 text-pink-600 dark:text-pink-400" />
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Consulting Services</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            We supply professional consulting services to help you ensure the safety and protection of your building and its occupants. Our team of experienced technicians and industry experts can work with you to assess your current fire safety systems and identify areas for improvement.
          </p>
          <div class="space-y-2 mb-6">
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              System design & specification
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Risk assessments
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Compliance evaluations
            </div>
          </div>
          <UButton
            size="sm"
            variant="soft"
            class="w-full"
          >
            Schedule Consultation
          </UButton>
        </div>

        <!-- Additional Service Card for balance -->
        <div class="bg-white dark:bg-gray-900/50 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-my-red-500 dark:hover:border-red-600 transform hover:-translate-y-2 transition-all duration-300 md:col-span-2 lg:col-span-1">
          <div class="w-16 h-16 bg-my-red-100 dark:bg-red-900/20 rounded-xl flex items-center justify-center mb-6">
            <UIcon name="i-heroicons-phone" class="w-8 h-8 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-4">24/7 Emergency Support</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            Round-the-clock emergency response service for critical fire safety system failures. Our experienced technicians are always ready to respond to urgent situations, ensuring minimal downtime and maximum protection for your facility.
          </p>
          <div class="space-y-2 mb-6">
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Immediate response team
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Emergency repair services
            </div>
            <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500 mr-2" />
              Temporary system solutions
            </div>
          </div>
          <UButton
            size="sm"
            variant="soft"
            class="w-full"
          >
            Emergency Hotline
          </UButton>
        </div>
      </div>
    </div>
  </section>

  <!-- DIVIDER -->
  <div class="h-0.5 w-100 m-auto bg-my-red-500"></div>

  <ContactSection></ContactSection>
</template>

<script setup lang="ts">
const router = useRouter()

// Page meta
useHead({
  title: 'Fire Safety Services - FireSparx Melbourne',
  meta: [
    { name: 'description', content: 'Comprehensive fire safety services in Melbourne. Wireless fire detection, smoke alarms, gas suppression systems, and professional maintenance services.' }
  ]
})

const navigateTo = (route: string) => {
  router.push(route)
}

const scrollToServices = () => {
  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
}

const callNow = () => {
  window.open('tel:+61398765432')
}
</script>

<style scoped>
@keyframes bounce {
  0%, 100% { transform: translateY(0) translateX(-50%); }
  50% { transform: translateY(-10px) translateX(-50%); }
}
.animate-bounce { 
  animation: bounce 2s ease-in-out infinite; 
}

/* Custom scrollbar for better UX */
html {
  scroll-behavior: smooth;
}

/* Hover effects enhancement */
.group:hover .group-hover\:scale-110 {
  transform: scale(1.1);
}
</style>