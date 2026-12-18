export interface ModuleStep {
  id: string;
  text: string;
}

export interface MediaSlotSlide {
  title: string;
  text: string;
}

export interface MediaSlot {
  type: "image" | "video" | "slideshow" | "infographic" | "animation";
  description: string;
  label?: string;
  src?: string;
  alt?: string;
  slides?: MediaSlotSlide[];
  /**
   * Requirement 4.1 (Hearing - Multimedia Control & Alternates):
   * path to a WebVTT (.vtt) captions file for this video, e.g.
   * "/captions/module-2-passcode-guide.vtt". Optional so existing
   * videos keep working while caption files are authored one by one.
   * TODO: author real .vtt files for each video src below and wire
   * them in here — this field is intentionally left empty until real
   * caption text is available, since captions must match what is
   * actually said in each video.
   */
  captionsSrc?: string;
}

export interface ContentBlock {
  type: "text";
  text: string;
  /** Optional plain-language note; shown via expandable bulb beside this paragraph */
  contextualTip?: string;
}

export interface MediaBlock {
  type: "media";
  slot: MediaSlot;
}

export type SectionBlock = ContentBlock | MediaBlock;

export interface ModuleSection {
  title: string;
  blocks: SectionBlock[];
  keyInfo?: string[];
}

export interface ModuleData {
  /** Which phone type this content is written for. Android modules are separate copies with "-android" appended to the slug. */
  platform: "ios" | "android";
  slug: string;
  title: string;
  scenario?: string;
  steps: ModuleStep[];
  sections?: ModuleSection[];
  tip?: string;
  reassurance?: string;
  safetyCallout?: string;
  examples?: string;
  estimatedMinutes: number;
  afterCheckQuestion?: string;
  hasInteractiveMessage?: boolean;
}

export const MODULES: ModuleData[] = [
  {
    "platform": "ios",
    "slug": "getting-comfortable",
    "title": "Getting Comfortable with Your Device",
    "scenario": "Learn to make your device work for you—from reading text clearly to fixing mistakes without fear.",
    "estimatedMinutes": 15,
    "steps": [
      {
        "id": "1",
        "text": "Making the Screen Work for You: Adjust font size, dark mode, and brightness."
      },
      {
        "id": "2",
        "text": "Navigating Without Fear: Tap to open an app, swipe to turn the page, and long-press for extra options."
      },
      {
        "id": "3",
        "text": "What Happens If I Make a Mistake?: Use Back, Home, or restart."
      },
      {
        "id": "4",
        "text": "Arthur's Aha! Moment: Read comfortably with large text and Dark Mode."
      }
    ],
    "sections": [
      {
        "title": "Section 1: Making the Screen Work for You",
        "blocks": [
          {
            "type": "text",
            "text": "Just like getting a new pair of glasses, your device can be adjusted to fit your vision perfectly. Let's look at how Arthur made his phone readable again."
          },
          {
            "type": "text",
            "text": "Path: Settings → Display & Brightness → Text Size",
            "contextualTip": "“Settings” is the grey gear app. Inside Display & Brightness, Text Size is a slider—move it slowly until reading feels easy. You can always move it back."
          },
          {
            "type": "text",
            "text": "Open Settings: Tap the grey gear icon on your Home Screen."
          },
          {
            "type": "text",
            "text": "Go to Display & Brightness: Scroll down and tap Display & Brightness."
          },
          {
            "type": "text",
            "text": "Open Text Size: Tap Text Size."
          },
          {
            "type": "text",
            "text": "Adjust the Slider: Drag the slider to the right to make text bigger, or to the left to make it smaller."
          },
          {
            "type": "text",
            "text": "Make Text Bold: Go back to Display & Brightness and turn on Bold Text for thicker, easier-to-read letters."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "A slow-paced screen recording of an iPhone. It follows the path: Settings > Display & Brightness > Text Size, drags the slider to make text bigger, then goes back and turns on Bold Text.",
              "label": "Video Guide: Make Text Bigger and Bolder",
              "alt": "Video guide showing how to change Text Size and turn on Bold Text on an iPhone.",
              "src": "/module1_section1.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 2: Navigating Without Fear",
        "blocks": [
          {
            "type": "text",
            "text": "Every app on your iPhone is controlled with three simple finger movements. Once you know them, you'll know how to open an app, turn a page, or find more options."
          },
          {
            "type": "text",
            "text": "The Tap (to open an app): Touch an app icon once, quickly and lightly, then lift your finger. For example, tap Notes and it opens."
          },
          {
            "type": "text",
            "text": "The Swipe (to turn the page): Place your finger on the screen and slide it left or right in one smooth, steady motion. On the Home Screen, this moves you to the next page of apps."
          },
          {
            "type": "text",
            "text": "The Long-Press (for extra options): Touch an app icon and keep your finger still for about a second. A menu pops up with choices such as Share App, Edit Home Screen, and Remove App."
          },
          {
            "type": "text",
            "text": "Opened a menu by accident? You don't have to choose anything. Tap an empty spot on the screen and the menu closes."
          },
          {
            "type": "text",
            "text": "Don't be afraid to touch the screen! It is designed to be sturdy. Try swiping left and right on your Home Screen now."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "An animated iPhone guide to touch gestures. A finger taps the Notes icon to open it, swipes left across the Home Screen to turn to the next page, then long-presses the Camera icon to show a menu with Share App, Edit Home Screen, and Remove App. It ends with quick tips: tap lightly, keep swipes smooth, and hold still to long-press.",
              "label": "Video Guide: Tap, Swipe, and Long-Press",
              "alt": "Video guide showing the three touch gestures on an iPhone: tapping an app to open it, swiping to change Home Screen pages, and long-pressing an app icon for more options.",
              "src": "/module1_section2.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 3: What Happens If I Make a Mistake?",
        "blocks": [
          {
            "type": "text",
            "text": "The biggest secret in technology? Everyone makes mistakes. Here is your 'Escape Plan' for when you get stuck."
          },
          {
            "type": "text",
            "text": "Tap the Back Arrow: If you open the wrong page, tap the Back arrow (<) at the top-left of the screen to return to where you were."
          },
          {
            "type": "text",
            "text": "Or Swipe to Go Back: Place your finger on the left edge of the screen and swipe toward the right."
          },
          {
            "type": "text",
            "text": "Search Instead of Hunting: In Settings, tap the Search box and type what you are looking for, such as “Display”. Then tap the result you want."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "",
              "label": "Video Guide: Getting Back on Track",
              "alt": "Video guide showing how to go back after tapping the wrong option, and how to use the Settings search box on an iPhone.",
              "src": "/module1_section3.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 4: Arthur's \"Aha!\" Moment",
        "blocks": [
          {
            "type": "text",
            "text": "Arthur can now read his grandson's messages without a magnifying glass. By turning on Dark Mode and increasing the font, the phone is no longer an enemy—it's a bridge to his family."
          },
          {
            "type": "text",
            "text": "Path: Settings → Display & Brightness → Appearance"
          },
          {
            "type": "text",
            "text": "Open Display & Brightness: Open Settings, then tap Display & Brightness."
          },
          {
            "type": "text",
            "text": "Choose Light or Dark: Under Appearance, tap Dark for a dark screen with light text, or Light for the standard look."
          },
          {
            "type": "text",
            "text": "Switch Automatically: Turn on Automatic, then tap Options to choose Sunset to Sunrise or a Custom Schedule."
          },
          {
            "type": "text",
            "text": "Adjust Brightness: Drag the Brightness slider to the right for a brighter screen, or to the left to dim it."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "",
              "label": "Video Guide: Dark Mode and Brightness",
              "alt": "Video guide showing how to switch between Light and Dark mode, schedule it automatically, and adjust brightness on an iPhone.",
              "src": "/module1_section4.mp4"
            }
          }
        ]
      }
    ],
    "tip": "Take your time. You can always change settings back if something doesn't feel right."
  },
  {
    "platform": "ios",
    "slug": "first-line-of-defence",
    "title": "Your First Line of Defence",
    "scenario": "Elena, an active grandmother, once left her phone at a park while chasing her grandson. She was terrified that someone could see her private photos or access her banking. In this module, we turn Elena's phone into a digital vault so she can enjoy her day with peace of mind.",
    "estimatedMinutes": 20,
    "steps": [],
    "sections": [
      {
        "title": "Section 1: Why Screen Lock is Your Best Friend",
        "blocks": [
          {
            "type": "text",
            "text": "A screen lock is the primary barrier between your private life and a stranger."
          },
          {
            "type": "text",
            "text": "What is a screen lock?: A security feature that requires proof of identity before the device opens."
          },
          {
            "type": "text",
            "text": "The house analogy: leaving a phone without a lock is like leaving your front door wide open."
          },
          {
            "type": "text",
            "text": "What it protects: your banking apps, private messages, and personal photos."
          },
          {
            "type": "media",
            "slot": {
              "type": "image",
              "description": "Illustration titled Digital and Physical Security: physical lock on a door, Elena using her phone in the kitchen, and digital lock with bank card and fingerprint on a smartphone.",
              "src": "/module-2-digital-physical-security.jpg",
              "alt": "Digital and Physical Security illustration: physical lock and keys, Elena smiling at her phone, and a phone screen showing bank security and fingerprint unlock."
            }
          }
        ]
      },
      {
        "title": "Section 2: Choosing Your Key (Screen Lock Types)",
        "blocks": [
          {
            "type": "text",
            "text": "Different locks offer different levels of security and convenience. Four common types are compared below with a house analogy."
          },
          {
            "type": "text",
            "text": "PIN: A short sequence of numbers—like a keypad code on your front door."
          },
          {
            "type": "text",
            "text": "Pattern: A shape you draw on a grid of dots—like a secret knock or a specific way you turn a handle."
          },
          {
            "type": "text",
            "text": "Password: A mix of letters, numbers, and symbols—like a long, complex physical key that is hard to copy."
          },
          {
            "type": "text",
            "text": "Biometrics: Using your fingerprint or face to unlock—like a high-tech lock that opens only when it sees you or feels your touch."
          }
        ]
      },
      {
        "title": "Section 3: Task: Changing Your Passcode (iPhone)",
        "blocks": [
          {
            "type": "text",
            "text": "For Elena, her passcode is the key to her front door. If she thinks someone else might know it, or it's too easy to guess, she changes it—so her private information stays protected."
          },
          {
            "type": "text",
            "text": "Path: Settings → Face ID & Passcode → Change Passcode"
          },
          {
            "type": "text",
            "text": "Open Settings: Open the Settings app on your device."
          },
          {
            "type": "text",
            "text": "Go to Face ID & Passcode: Scroll down and tap Face ID & Passcode, then enter your current passcode to open it."
          },
          {
            "type": "text",
            "text": "Tap Change Passcode: Scroll down and tap Change Passcode."
          },
          {
            "type": "text",
            "text": "Enter Your Current Passcode: Type the passcode you use now to unlock your iPhone."
          },
          {
            "type": "text",
            "text": "Enter a New Passcode: Type a new 6-digit passcode. To pick a 4-digit or custom code instead, tap Passcode Options."
          },
          {
            "type": "text",
            "text": "Verify Your New Passcode: Type the new passcode again. When you see \"Passcode Changed\", you're done."
          },
          {
            "type": "text",
            "text": "Forgot the new one? For the next 72 hours, your old passcode can be used to reset it."
          },
          {
            "type": "text",
            "text": "Tip: Keep it private, and avoid easy ones like 000000, 123456, or your birth year."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "",
              "label": "Video Guide: Change Your Passcode",
              "alt": "Video guide showing how to open Face ID & Passcode on an iPhone, enter the current passcode, then enter and verify a new one, with practice rounds.",
              "src": "/module2_section3.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 4: Biometrics: The Magic Touch",
        "blocks": [
          {
            "type": "text",
            "text": "For Elena, biometrics are the magic touch: her phone can recognize her face or fingerprint so she can unlock it quickly and safely."
          },
          {
            "type": "text",
            "text": "Path: Settings → Face ID & Passcode → Set Up Face ID"
          },
          {
            "type": "text",
            "text": "Open Settings: Open the Settings app on your device."
          },
          {
            "type": "text",
            "text": "Go to Face ID & Passcode: Scroll down and tap Face ID & Passcode, then enter your current passcode to open it."
          },
          {
            "type": "text",
            "text": "Tap Set Up Face ID: If Face ID is already set up, tap Reset Face ID first, then tap Set Up Face ID."
          },
          {
            "type": "text",
            "text": "Scan Your Face: Position your face within the frame, then move your head slowly in a circle until the circle is complete. Your iPhone asks you to do this twice."
          },
          {
            "type": "text",
            "text": "Choose a Mask Option: Tap Use Face ID with a Mask or Don't Use Face ID with a Mask. When you see \"Face ID is Now Set Up\", you're done."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "Video guide showing the Face ID setup steps.",
              "label": "Video Guide: Set Up Face ID",
              "alt": "Video guide showing how to set up Face ID on an iPhone: open Face ID & Passcode, start setup, move your head slowly to complete the circle, and finish.",
              "src": "/module2_section4.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 5: The Safety Nap (Auto-Lock)",
        "blocks": [
          {
            "type": "text",
            "text": "For Elena, Auto-Lock is like a safety nap for her phone. Even if she forgets to lock it herself, the phone protects her private information after a short time."
          },
          {
            "type": "text",
            "text": "Path: Settings → Display & Brightness → Auto-Lock"
          },
          {
            "type": "text",
            "text": "Open Display & Brightness Settings: Go to Settings, then tap Display & Brightness."
          },
          {
            "type": "text",
            "text": "Open Auto-Lock Settings: Tap on Auto-Lock."
          },
          {
            "type": "text",
            "text": "Choose Auto-Lock Time: Tap 1 Minute. A check mark shows your choice. (30 Seconds works too—just avoid Never.)"
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "Video guide showing how to set Auto-Lock on an iPhone.",
              "label": "Video Guide: Set Auto-Lock",
              "alt": "Video guide showing how to open Display & Brightness on an iPhone, tap Auto-Lock, and choose 1 Minute.",
              "src": "/module2_section5.mp4"
            }
          }
        ]
      }
    ],
    "tip": "Set up screen lock today. It takes minutes and protects everything on your phone."
  },
  {
    "platform": "ios",
    "slug": "two-factor-auth",
    "title": "Two-Factor Authentication (2FA)",
    "scenario": "Sam now has strong passphrases, but he still worries: What if a clever thief guesses my password anyway? We explain to Sam that 2FA is like a high-security apartment building. Even if a stranger steals your front door key (your password), they still cannot get past the security guard in the lobby (the 2FA code on your phone).",
    "estimatedMinutes": 16,
    "steps": [
      {
        "id": "1",
        "text": "What is 2FA?: Learn the Two-Key Rule: something you know and something you have."
      },
      {
        "id": "2",
        "text": "Task: Turning on 2FA for your Apple ID: Turn on two-factor authentication and confirm your phone number for security codes."
      },
      {
        "id": "3",
        "text": "Integrating 2FA into Your Daily Life: Trusted devices, staying safe on public computers, and automatic code filling from Messages."
      },
      {
        "id": "4",
        "text": "Best Practices for 2FA Management: Backup codes, MFA fatigue, and keeping authenticator apps backed up."
      }
    ],
    "sections": [
      {
        "title": "Section 1: What is 2FA? (The Two-Key Rule)",
        "blocks": [
          {
            "type": "text",
            "text": "Two-Factor Authentication (2FA) is a safety check that requires two different pieces of evidence to prove it is really you."
          },
          {
            "type": "text",
            "text": "Factor 1: Something you KNOW. This is your secret password or passphrase."
          },
          {
            "type": "text",
            "text": "Factor 2: Something you HAVE. This is your physical iPhone, which receives a unique, one-time code."
          },
          {
            "type": "media",
            "slot": {
              "type": "image",
              "description": "Illustration titled Two-Factor Authentication: laptop with email and password, plus phone with authenticator code, equals unlocked access with treasure chest and sign-in.",
              "label": "Two-Factor Authentication",
              "src": "/module-3-two-factor-authentication.jpg",
              "alt": "Three steps: password on laptop, authenticator code on phone, successful sign-in with treasure chest."
            }
          }
        ]
      },
      {
        "title": "Section 2: Task: Turning on 2FA for your Apple ID",
        "blocks": [
          {
            "type": "text",
            "text": "Since Sam's iPhone holds his family photos and banking details, securing his Apple ID is his top priority."
          },
          {
            "type": "text",
            "text": "Path: Settings → [Your Name] → Sign-In & Security → Two-Factor Authentication"
          },
          {
            "type": "text",
            "text": "Open Settings: Go to the Settings app on your iPhone."
          },
          {
            "type": "text",
            "text": "Access Your Apple Account: Tap your name at the top, then select Sign-In & Security."
          },
          {
            "type": "text",
            "text": "Open Two-Factor Authentication: Tap Two-Factor Authentication. If it is already on, you'll see your trusted devices listed under Verify Using."
          },
          {
            "type": "text",
            "text": "Add a Trusted Phone Number: Tap Add a Trusted Phone Number. Type the phone number where you want to get codes, choose Text message, then tap Continue."
          },
          {
            "type": "text",
            "text": "Receive Verification Code: A text message with a 6-digit code pops up at the top of the screen."
          },
          {
            "type": "text",
            "text": "Enter the Verification Code: Type the 6 digits into the Enter Verification Code boxes."
          },
          {
            "type": "text",
            "text": "Setup Complete: A green check mark and \"Verified\" appear. Your trusted phone number has been added, and 2FA will send your codes there."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "A screen recording of an iPhone. It opens Settings, taps the name at the top, selects Sign-In & Security, then Two-Factor Authentication. It taps Add a Trusted Phone Number, types a number, chooses Text message, and taps Continue. A text message with a 6-digit code arrives, the code is typed in, and Verified appears. It ends with quick tips: never share your codes, add a backup number, and keep your number current.",
              "label": "Video Guide: Turn On 2FA for Apple ID",
              "alt": "Video guide showing how to open your Apple Account on an iPhone, go to Sign-In & Security, open Two-Factor Authentication, add a trusted phone number, and enter the verification code.",
              "src": "/module3_section2.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 3: Integrating 2FA into Your Daily Life",
        "blocks": [
          {
            "type": "text",
            "text": "Sam might worry that he has to type a code every single time he looks at his email. Thankfully, your iPhone is smart enough to know when it's really you."
          },
          {
            "type": "text",
            "text": "Trusted Devices: The \"I Know You\" Rule: When Sam logs into a website (like his bank) on his own home computer, the site will often ask: \"Trust this browser?\"."
          },
          {
            "type": "text",
            "text": "If Sam clicks \"Yes\": The website will remember his computer. He won't have to enter a 2FA code again on that specific computer for a long time."
          },
          {
            "type": "text",
            "text": "Safety Tip: Sam should never click \"Trust\" on a public computer, like the ones at the library. He chooses \"Not now\" and signs out when he's done."
          },
          {
            "type": "text",
            "text": "Automatic Code Filling: Sam doesn't always have to memorize the 6-digit code. His iPhone can \"read\" the code from a text message and suggest it right above the keyboard."
          },
          {
            "type": "text",
            "text": "Turn On AutoFill: Go to Settings → General → AutoFill & Passwords and make sure AutoFill Passwords and Passkeys is on. Turn on Delete After Use so used codes are cleared from Messages automatically."
          },
          {
            "type": "text",
            "text": "How it works: When the box for the code appears, Sam will see a button above the keyboard that says \"From Messages\" with the code. He just taps that button, and the iPhone types the code for him."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "A guide to 2FA in daily life. On Sam's home computer, a bank website asks \"Trust this browser?\" and he clicks Trust; on a library computer he clicks Not now. Then an iPhone opens Settings → General → AutoFill & Passwords to turn AutoFill on. A sign-in page asks for a code, a text message arrives, and the \"From Messages\" code above the keyboard is tapped to fill it in. It ends with a recap: trust your own devices, never on public computers, and tap From Messages.",
              "label": "Video Guide: 2FA in Your Daily Life",
              "alt": "Video guide showing when to trust a browser on a home computer, why to choose Not Now on a public computer, how to turn on AutoFill on an iPhone, and how to tap the From Messages code above the keyboard to fill it in.",
              "src": "/module3_section3.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 4: Best Practices for 2FA Management",
        "blocks": [
          {
            "type": "text",
            "text": "To keep Sam's \"Second Lock\" working perfectly, he should follow these three golden rules:"
          },
          {
            "type": "text",
            "text": "Guard Your \"Emergency Keys\" (Backup Codes): When Sam sets up 2FA for an account, the website will often show a list of 10-digit backup codes."
          },
          {
            "type": "text",
            "text": "Sam's Task: He should print these out and put them in a physical safe or a locked drawer in his desk."
          },
          {
            "type": "text",
            "text": "Why?: If Sam's phone is lost or broken, these codes are the only way to get back into his accounts without a long, difficult recovery process."
          },
          {
            "type": "text",
            "text": "Beware of \"MFA Fatigue\" (The Spam Trick): Sometimes, a hacker who has Sam's password will try to \"wear him down\" by sending dozens of 2FA requests to his phone in a row."
          },
          {
            "type": "text",
            "text": "The Rule: If Sam's phone starts buzzing with \"Sign-In Requested\" and he is not trying to log in, he must tap \"Don't Allow\" every single time."
          },
          {
            "type": "text",
            "text": "Don't get tired: Hackers hope you will get annoyed and just hit \"Allow\" to make the buzzing stop. Stay firm!"
          },
          {
            "type": "text",
            "text": "Backup Your \"Keymaker\" (Authenticator Apps): If Sam decides to use an app like Authy or Google Authenticator instead of text messages, he must ensure the app itself is backed up."
          },
          {
            "type": "text",
            "text": "The Step: Inside the app settings, Sam should look for \"Backup Password\" or \"Cloud Sync\". This ensures that if he gets a new phone, his \"Second Keys\" move with him."
          }
        ]
      }
    ],
    "reassurance": "Backup codes are your safety net. Keep them somewhere safe and you won't get locked out."
  },
  {
    "platform": "ios",
    "slug": "app-permissions",
    "title": "App Permissions & Safety",
    "scenario": "Setting Boundaries for Your Digital Guests. The Elena Story: Elena downloaded a new Weather App to plan her garden. Suddenly, a box popped up asking for permission to see her Photos and Contacts. Elena thought, \"Why does a weather app need to see my grandkids' pictures?\" This module teaches Elena how to say No to nosy apps.",
    "estimatedMinutes": 22,
    "steps": [
      {
        "id": "1",
        "text": "What are App Permissions?: Your phone is like your home; apps are guests. Learn the key permissions—including Background App Refresh—and when each makes sense."
      },
      {
        "id": "2",
        "text": "The Rule of Least Access: Only give an app the bare minimum. If a request feels nosy, tap Don't Allow."
      },
      {
        "id": "3",
        "text": "Task: How to Take Back a Key (iPhone): Use Settings → Apps to pick an app and change what it is allowed to access."
      },
      {
        "id": "4",
        "text": "App Download Safety: Check the developer, review counts, and red flags before you tap Get in the App Store."
      },
      {
        "id": "5",
        "text": "The Permission Request Checklist: Three questions to ask before you tap Allow on any new app."
      }
    ],
    "sections": [
      {
        "title": "Section 1: What are App Permissions?",
        "blocks": [
          {
            "type": "text",
            "text": "Think of your phone as your home. Apps are like guests. Some guests only need to stay in the hallway (Notifications), while others might ask to enter your office (Files) or your backyard (Location). Permissions are the keys you give them."
          },
          {
            "type": "text",
            "text": "The Key Permissions Explained"
          },
          {
            "type": "text",
            "text": "Location: Tells the app where you are. Essential for Maps, but a \"Calculator\" doesn't need it."
          },
          {
            "type": "text",
            "text": "Camera: Lets the app take photos. Needed for video calls, but suspicious for a \"Battery Saver\" app."
          },
          {
            "type": "text",
            "text": "Microphone: Lets the app hear you. Necessary for recording a memo, but shouldn't be \"on\" for a simple game."
          },
          {
            "type": "text",
            "text": "Contacts: Gives the app your friends' phone numbers. Be careful—some apps use this to send spam."
          },
          {
            "type": "text",
            "text": "Storage/Photos: Lets an app see your saved pictures. Only give this to apps you trust to handle your memories."
          },
          {
            "type": "text",
            "text": "Notifications: Lets the app \"beep\" or \"buzz\" to get your attention. Turn this off if an app is too noisy."
          },
          {
            "type": "text",
            "text": "Background App Refresh: This allows apps to check for new information (like weather updates or new emails) even when you aren't using them."
          },
          {
            "type": "media",
            "slot": {
              "type": "image",
              "description": "iPhone Settings screen for the Weather app: Allow Weather to Access lists Location (While Using), Siri, Search, and Cellular Data (on), followed by Temperature Unit and Locations options.",
              "label": "Weather App permissions in Settings",
              "src": "/module4.PNG",
              "alt": "Screenshot of iPhone Settings for the Weather app showing Allow Weather to Access: Location set to While Using, Siri, Search, and Cellular Data turned on."
            }
          }
        ]
      },
      {
        "title": "Section 2: The Rule of Least Access",
        "blocks": [
          {
            "type": "text",
            "text": "Elena's Golden Rule: Only give an app the bare minimum it needs to do its job."
          },
          {
            "type": "text",
            "text": "Example: A Pizza app needs your Location to deliver food, but it does not need your Camera."
          },
          {
            "type": "text",
            "text": "Elena's Action: If a request feels nosy, tap Don't Allow. If the app truly needs it to work, it will ask you again later with an explanation."
          }
        ]
      },
      {
        "title": "Section 3: Task: How to Take Back a \"Key\" (iPhone)",
        "blocks": [
          {
            "type": "text",
            "text": "If Elena gave an app permission by mistake, she can evict that app from her private data at any time."
          },
          {
            "type": "text",
            "text": "Path: Settings → Apps → [choose the app, e.g. Weather or WhatsApp]"
          },
          {
            "type": "text",
            "text": "Open Settings: Tap the grey Settings (gear) icon."
          },
          {
            "type": "text",
            "text": "Go to Apps: Tap the Search bar at the top of Settings and type \"Apps\", or scroll down and tap Apps."
          },
          {
            "type": "text",
            "text": "Find Your App: Tap Search Apps at the top and type the app's name (for example, \"Weather\"), or scroll through the A–Z list and tap the app."
          },
          {
            "type": "text",
            "text": "See What It Can Access: The app's page lists everything it is allowed to use, such as Location, Contacts, Photos, Microphone, and Camera."
          },
          {
            "type": "text",
            "text": "Change Location Access: Tap Location and choose While Using the App instead of Always. If the app doesn't need to know where you are, choose Never."
          },
          {
            "type": "text",
            "text": "Choose Contacts Access: For an app like WhatsApp, tap Contacts and choose Limited Access instead of Full Access. Then tap Edit Selected Contacts to pick only the people you want to share."
          },
          {
            "type": "text",
            "text": "Done: Your changes save right away. Tap the Back arrow (<) to check the next app."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "A screen recording of an iPhone. It opens Settings, finds Apps using the Search bar or by scrolling, then searches for the Weather app and changes Location from Always to While Using the App. It scrolls to Calculator, then opens WhatsApp, changes Location to While Using the App, and changes Contacts from Full Access to Limited Access. It ends with quick tips: only allow what's needed, share only some contacts, and check your apps often.",
              "label": "Video Guide: Change an App's Permissions",
              "alt": "Video guide showing how to open Settings, go to Apps, find an app such as Weather or WhatsApp, change Location to While Using the App, and set Contacts to Limited Access on an iPhone.",
              "src": "/module4_section3.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 4: App Download Safety: Judging Before Installing",
        "blocks": [
          {
            "type": "text",
            "text": "Before Elena taps Get in the App Store, she should look for these three Green Flags:"
          },
          {
            "type": "text",
            "text": "The Developer: Check if the name looks professional (for example, Google LLC or Microsoft)."
          },
          {
            "type": "text",
            "text": "Review Counts: Look for apps with thousands of reviews. If it only has two reviews and they look like bot talk, stay away."
          },
          {
            "type": "text",
            "text": "Red Flags: Watch out for misspelled names (like Face-book with a dash) or blurry, low-quality icons."
          }
        ]
      },
      {
        "title": "Section 5: The Permission Request Checklist",
        "blocks": [
          {
            "type": "text",
            "text": "Before Elena taps Allow on any new app, she should ask these three questions:"
          },
          {
            "type": "text",
            "text": "Does this app NEED this to work? (For example, does a flashlight need my contacts? No.)"
          },
          {
            "type": "text",
            "text": "Am I okay with this company seeing this?"
          },
          {
            "type": "text",
            "text": "Can I choose Allow Once? (This gives the key for today only, and the door locks again tomorrow.)"
          }
        ]
      }
    ],
    "safetyCallout": "You can turn permissions back on later if something stops working."
  },
  {
    "platform": "ios",
    "slug": "software-updates",
    "title": "Software Updates & Habits",
    "scenario": "Updates fix security holes—like fixing a broken window latch. A simple monthly routine keeps you safe.",
    "estimatedMinutes": 12,
    "steps": [
      {
        "id": "1",
        "text": "Why Updates Matter: Updates patch holes in your phone's code. They fix security problems and keep your device running smoothly."
      },
      {
        "id": "2",
        "text": "Checking for Updates: Open Settings > Software Update. Tap 'Check for Update.' If one is available, install when on Wi-Fi and charging."
      },
      {
        "id": "3",
        "text": "Enabling Automatic Updates: Turn on 'Install Automatically' so updates happen overnight. Your phone will update while you sleep."
      },
      {
        "id": "4",
        "text": "The Monthly Safety Checklist: Once a month: check for updates, delete one unused app, confirm your cloud backup worked."
      }
    ],
    "afterCheckQuestion": "Did you check for updates and install any that were available?",
    "tip": "Updates are free and important. Don't skip them."
  },
  {
    "platform": "ios",
    "slug": "scams-phishing",
    "title": "Recognising Scams & Phishing",
    "estimatedMinutes": 15,
    "steps": [],
    "hasInteractiveMessage": true
  },
  {
    "platform": "ios",
    "slug": "public-wifi-browsing",
    "title": "Public Wi-Fi & Safe Browsing",
    "scenario": "Public Wi-Fi is convenient but not always safe. Learn when to browse and when to wait.",
    "estimatedMinutes": 12,
    "steps": [
      {
        "id": "1",
        "text": "Public Wi-Fi Risks: In a library or café, Wi-Fi is 'open'—others could see what you do. Browsing news? Safe. Logging into your bank? Wait until you're home."
      },
      {
        "id": "2",
        "text": "Recognising Secure Websites: Look at the address bar. 'https://' and a padlock icon mean the site is secure. No padlock? Don't enter passwords."
      },
      {
        "id": "3",
        "text": "What a VPN Is: A VPN creates a private tunnel through public Wi-Fi. In a VPN app, tap Connect—the shield turns from grey to blue when active."
      }
    ],
    "tip": "When in doubt, wait until you're on your home network."
  },
  {
    "platform": "ios",
    "slug": "caches-cookies-clutter",
    "title": "Caches, Cookies & Digital Clutter",
    "scenario": "Clear the digital clutter. Your cache is like a pantry—sometimes it needs a clean-out.",
    "estimatedMinutes": 10,
    "steps": [
      {
        "id": "1",
        "text": "What Is a Cache?: The cache stores things you use often so the phone loads faster. Over time it can slow things down. Clearing it helps."
      },
      {
        "id": "2",
        "text": "Cookies & History: Clear your browsing data to remove digital footprints. In your browser settings, select 'Cookies' and 'History' to delete."
      },
      {
        "id": "3",
        "text": "Private Browsing Mode: Incognito or Private mode means the browser won't remember where you went. But your internet provider still knows—use it for privacy from others on your device."
      }
    ],
    "tip": "Clearing cache and cookies occasionally keeps your device running smoothly."
  },
  {
    "platform": "android",
    "slug": "getting-comfortable-android",
    "title": "Getting Comfortable with Your Device",
    "scenario": "Learn to make your device work for you—from reading text clearly to fixing mistakes without fear.",
    "estimatedMinutes": 15,
    "steps": [
      {
        "id": "1",
        "text": "Making the Screen Work for You: Adjust font size, dark mode, and brightness."
      },
      {
        "id": "2",
        "text": "Navigating Without Fear: Practice tap, swipe, and long-press gestures."
      },
      {
        "id": "3",
        "text": "What Happens If I Make a Mistake?: Use Back, Home, or restart."
      },
      {
        "id": "4",
        "text": "Arthur's Aha! Moment: Read comfortably with large text and Dark Mode."
      }
    ],
    "sections": [
      {
        "title": "Section 1: Making the Screen Work for You",
        "blocks": [
          {
            "type": "text",
            "text": "Just like getting a new pair of glasses, your device can be adjusted to fit your vision perfectly. Let's look at how Arthur made his tablet readable again."
          },
          {
            "type": "text",
            "text": "To change your text size, go to Settings > Display > Text Size. Use the slider at the bottom to find your comfort zone.",
            "contextualTip": "“Settings” is the grey gear app. Inside Display, Text Size is a slider—move it slowly until reading feels easy. You can always move it back."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "",
              "label": "Arthur's Tablet Text Size Walkthrough",
              "alt": "Arthur's tablet text size walkthrough video.",
              "src": "/arthur-tablet-text-solution.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 2: Navigating Without Fear",
        "blocks": [
          {
            "type": "text",
            "text": "Your screen responds to your touch. There are three 'magic moves' you need to know to move around confidently."
          },
          {
            "type": "media",
            "slot": {
              "type": "slideshow",
              "description": "Slideshow / Carousel",
              "slides": [
                {
                  "title": "The Tap",
                  "text": "An illustration of a finger tapping an icon once. To open an app."
                },
                {
                  "title": "The Swipe",
                  "text": "An arrow showing a finger sliding across the glass. To turn the page."
                },
                {
                  "title": "The Long-Press",
                  "text": "A finger holding down until a menu pops up. For extra options."
                }
              ]
            }
          },
          {
            "type": "text",
            "text": "Don't be afraid to touch the screen! It is designed to be sturdy. Try swiping left and right on your home screen now."
          }
        ]
      },
      {
        "title": "Section 3: What Happens If I Make a Mistake?",
        "blocks": [
          {
            "type": "text",
            "text": "The biggest secret in technology? Everyone makes mistakes. Here is your 'Escape Plan' for when you get stuck."
          },
          {
            "type": "media",
            "slot": {
              "type": "infographic",
              "description": "A 'Safety Toolkit' graphic showing three icons: 1. The Back Arrow (<), 2. The Home Button/Bar, 3. The Power Button."
            }
          },
          {
            "type": "text",
            "text": "If you click a link by accident or a weird window pops up, simply tap the Back Button or the Home Bar to return to safety. If the screen freezes, a simple 'Restart' is like a quick nap for your phone—it wakes up refreshed and ready to work."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "Live-action video of a hand demonstrating how to hold the side buttons to trigger the 'Power Off' slider."
            }
          }
        ]
      },
      {
        "title": "Section 4: Arthur's \"Aha!\" Moment",
        "blocks": [
          {
            "type": "text",
            "text": "Arthur can now read his grandson's messages without a magnifying glass. By turning on Dark Mode and increasing the font, the tablet is no longer an enemy—it's a bridge to his family."
          },
          {
            "type": "media",
            "slot": {
              "type": "image",
              "description": "A warm, high-quality photo of a senior smiling while looking at a tablet, clearly showing large, readable text on the screen."
            }
          }
        ]
      }
    ],
    "tip": "Take your time. You can always change settings back if something doesn't feel right."
  },
  {
    "platform": "android",
    "slug": "first-line-of-defence-android",
    "title": "Your First Line of Defence",
    "scenario": "Elena, an active grandmother, once left her phone at a park while chasing her grandson. She was terrified that someone could see her private photos or access her banking. In this module, we turn Elena's phone into a digital vault so she can enjoy her day with peace of mind.",
    "estimatedMinutes": 20,
    "steps": [],
    "sections": [
      {
        "title": "Section 1: Why Screen Lock is Your Best Friend",
        "blocks": [
          {
            "type": "text",
            "text": "A screen lock is the primary barrier between your private life and a stranger."
          },
          {
            "type": "text",
            "text": "What is a screen lock?: A security feature that requires proof of identity before the device opens."
          },
          {
            "type": "text",
            "text": "The house analogy: leaving a phone without a lock is like leaving your front door wide open."
          },
          {
            "type": "text",
            "text": "What it protects: your banking apps, private messages, and personal photos."
          },
          {
            "type": "media",
            "slot": {
              "type": "image",
              "description": "Illustration titled Digital and Physical Security: physical lock on a door, Elena using her phone in the kitchen, and digital lock with bank card and fingerprint on a smartphone.",
              "src": "/module-2-digital-physical-security.jpg",
              "alt": "Digital and Physical Security illustration: physical lock and keys, Elena smiling at her phone, and a phone screen showing bank security and fingerprint unlock."
            }
          }
        ]
      },
      {
        "title": "Section 2: Choosing Your Key (Screen Lock Types)",
        "blocks": [
          {
            "type": "text",
            "text": "Different locks offer different levels of security and convenience. Four common types are compared below with a house analogy."
          },
          {
            "type": "text",
            "text": "PIN: A short sequence of numbers—like a keypad code on your front door."
          },
          {
            "type": "text",
            "text": "Pattern: A shape you draw on a grid of dots—like a secret knock or a specific way you turn a handle."
          },
          {
            "type": "text",
            "text": "Password: A mix of letters, numbers, and symbols—like a long, complex physical key that is hard to copy."
          },
          {
            "type": "text",
            "text": "Biometrics: Using your fingerprint or face to unlock—like a high-tech lock that opens only when it sees you or feels your touch."
          }
        ]
      },
      {
        "title": "Section 3: Task: Changing Your Passcode (iPhone)",
        "blocks": [
          {
            "type": "text",
            "text": "For Elena, her passcode is the key to her front door. If she thinks someone else might know it, or it's too easy to guess, she changes it—so her private information stays protected."
          },
          {
            "type": "text",
            "text": "Path: Settings → Face ID & Passcode → Change Passcode"
          },
          {
            "type": "text",
            "text": "Open Settings: Open the Settings app on your device."
          },
          {
            "type": "text",
            "text": "Go to Face ID & Passcode: Scroll down and tap Face ID & Passcode, then enter your current passcode to open it."
          },
          {
            "type": "text",
            "text": "Tap Change Passcode: Scroll down and tap Change Passcode."
          },
          {
            "type": "text",
            "text": "Enter Your Current Passcode: Type the passcode you use now to unlock your iPhone."
          },
          {
            "type": "text",
            "text": "Enter a New Passcode: Type a new 6-digit passcode. To pick a 4-digit or custom code instead, tap Passcode Options."
          },
          {
            "type": "text",
            "text": "Verify Your New Passcode: Type the new passcode again. When you see \"Passcode Changed\", you're done."
          },
          {
            "type": "text",
            "text": "Forgot the new one? For the next 72 hours, your old passcode can be used to reset it."
          },
          {
            "type": "text",
            "text": "Tip: Keep it private, and avoid easy ones like 000000, 123456, or your birth year."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "",
              "label": "Video Guide: Change Your Passcode",
              "alt": "Video guide showing how to open Face ID & Passcode on an iPhone, enter the current passcode, then enter and verify a new one, with practice rounds.",
              "src": "/module2_section3.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 4: Biometrics: The Magic Touch",
        "blocks": [
          {
            "type": "text",
            "text": "For Elena, biometrics are the magic touch: her phone can recognize her face or fingerprint so she can unlock it quickly and safely."
          },
          {
            "type": "text",
            "text": "Path: Settings → Face ID & Passcode → Set Up Face ID"
          },
          {
            "type": "text",
            "text": "Open Settings: Open the Settings app on your device."
          },
          {
            "type": "text",
            "text": "Go to Face ID & Passcode: Scroll down and tap Face ID & Passcode, then enter your current passcode to open it."
          },
          {
            "type": "text",
            "text": "Tap Set Up Face ID: If Face ID is already set up, tap Reset Face ID first, then tap Set Up Face ID."
          },
          {
            "type": "text",
            "text": "Scan Your Face: Position your face within the frame, then move your head slowly in a circle until the circle is complete. Your iPhone asks you to do this twice."
          },
          {
            "type": "text",
            "text": "Choose a Mask Option: Tap Use Face ID with a Mask or Don't Use Face ID with a Mask. When you see \"Face ID is Now Set Up\", you're done."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "Video guide showing the Face ID setup steps.",
              "label": "Video Guide: Set Up Face ID",
              "alt": "Video guide showing how to set up Face ID on an iPhone: open Face ID & Passcode, start setup, move your head slowly to complete the circle, and finish.",
              "src": "/module2_section4.mp4"
            }
          }
        ]
      },
      {
        "title": "Section 5: The Safety Nap (Auto-Lock)",
        "blocks": [
          {
            "type": "text",
            "text": "For Elena, Auto-Lock is like a safety nap for her phone. Even if she forgets to lock it herself, the phone protects her private information after a short time."
          },
          {
            "type": "text",
            "text": "Path: Settings → Display & Brightness → Auto-Lock"
          },
          {
            "type": "text",
            "text": "Open Display & Brightness Settings: Go to Settings, then tap Display & Brightness."
          },
          {
            "type": "text",
            "text": "Open Auto-Lock Settings: Tap on Auto-Lock."
          },
          {
            "type": "text",
            "text": "Choose Auto-Lock Time: Tap 1 Minute. A check mark shows your choice. (30 Seconds works too—just avoid Never.)"
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "Video guide showing how to set Auto-Lock on an iPhone.",
              "label": "Video Guide: Set Auto-Lock",
              "alt": "Video guide showing how to open Display & Brightness on an iPhone, tap Auto-Lock, and choose 1 Minute.",
              "src": "/module2_section5.mp4"
            }
          }
        ]
      }
    ],
    "tip": "Set up screen lock today. It takes minutes and protects everything on your phone."
  },
  {
    "platform": "android",
    "slug": "two-factor-auth-android",
    "title": "Two-Factor Authentication (2FA)",
    "scenario": "Sam now has strong passphrases, but he still worries: What if a clever thief guesses my password anyway? We explain to Sam that 2FA is like a high-security apartment building. Even if a stranger steals your front door key (your password), they still cannot get past the security guard in the lobby (the 2FA code on your phone).",
    "estimatedMinutes": 16,
    "steps": [
      {
        "id": "1",
        "text": "What is 2FA?: Learn the Two-Key Rule: something you know and something you have."
      },
      {
        "id": "2",
        "text": "Task: Turning on 2FA for your Apple ID: Turn on two-factor authentication and confirm your phone number for security codes."
      },
      {
        "id": "3",
        "text": "Integrating 2FA into Your Daily Life: Trusted devices, staying safe on public computers, and automatic code filling from Messages."
      },
      {
        "id": "4",
        "text": "Best Practices for 2FA Management: Backup codes, MFA fatigue, and keeping authenticator apps backed up."
      }
    ],
    "sections": [
      {
        "title": "Section 1: What is 2FA? (The Two-Key Rule)",
        "blocks": [
          {
            "type": "text",
            "text": "Two-Factor Authentication (2FA) is a safety check that requires two different pieces of evidence to prove it is really you."
          },
          {
            "type": "text",
            "text": "Factor 1: Something you KNOW. This is your secret password or passphrase."
          },
          {
            "type": "text",
            "text": "Factor 2: Something you HAVE. This is your physical iPhone, which receives a unique, one-time code."
          },
          {
            "type": "media",
            "slot": {
              "type": "image",
              "description": "Illustration titled Two-Factor Authentication: laptop with email and password, plus phone with authenticator code, equals unlocked access with treasure chest and sign-in.",
              "label": "Two-Factor Authentication",
              "src": "/module-3-two-factor-authentication.jpg",
              "alt": "Three steps: password on laptop, authenticator code on phone, successful sign-in with treasure chest."
            }
          }
        ]
      },
      {
        "title": "Section 2: Task: Turning on 2FA for your Apple ID",
        "blocks": [
          {
            "type": "text",
            "text": "Since Sam's iPhone holds his family photos and banking details, securing his Apple ID is his top priority."
          },
          {
            "type": "text",
            "text": "Path: Settings → [Your Name] → Sign-In & Security → Two-Factor Authentication"
          },
          {
            "type": "text",
            "text": "Open Settings: Go to the Settings app on your iPhone."
          },
          {
            "type": "text",
            "text": "Access Your Apple Account: Tap your name at the top, then select Sign-In & Security."
          },
          {
            "type": "text",
            "text": "Turn On Two-Factor Authentication: Tap Two-Factor Authentication."
          },
          {
            "type": "text",
            "text": "Add a Trusted Phone Number: Enter a trusted phone number where you will receive verification codes, then tap Next."
          },
          {
            "type": "text",
            "text": "Receive Verification Code: A verification code will be sent to your trusted phone number."
          },
          {
            "type": "text",
            "text": "Enter the Verification Code: Enter the code on your iPhone to verify."
          },
          {
            "type": "text",
            "text": "Setup Complete: Two-factor authentication is now turned on, and your iPhone is set as a trusted device."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "A slow-paced screen recording of an iPhone. A finger taps the name at the top, selects Sign-In & Security, and toggles Two-Factor Authentication to On. A 1.5-second pause shows the 6-digit code arriving as a notification.",
              "label": "Video Guide: Turn On 2FA for Apple ID",
              "alt": "Video guide showing how to turn on two-factor authentication for Apple ID on an iPhone."
            }
          }
        ]
      },
      {
        "title": "Section 3: Integrating 2FA into Your Daily Life",
        "blocks": [
          {
            "type": "text",
            "text": "Sam might worry that he has to type a code every single time he looks at his email. Thankfully, your iPhone is smart enough to know when it's really you."
          },
          {
            "type": "text",
            "text": "Trusted Devices: The \"I Know You\" Rule: When Sam logs into a website (like his bank) on his own home computer, the site will often ask: \"Trust this browser?\"."
          },
          {
            "type": "text",
            "text": "If Sam clicks \"Yes\": The website will remember his computer. He won't have to enter a 2FA code again on that specific computer for a long time."
          },
          {
            "type": "text",
            "text": "Safety Tip: Sam should never click \"Trust\" on a public computer, like the ones at the library."
          },
          {
            "type": "text",
            "text": "Automatic Code Filling: Sam doesn't always have to memorize the 6-digit code. His iPhone can \"read\" the code from a text message and suggest it right above the keyboard."
          },
          {
            "type": "text",
            "text": "How it works: When the box for the code appears, Sam will see a button that says \"From Messages: ######\". He just taps that button, and the iPhone types the code for him."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "A screen recording of a login page asking for a 2FA code. A text message arrives at the top of the screen. Above the iPhone keyboard, a grey box appears with the code. The finger taps the box, and the numbers automatically fill into the website.",
              "label": "Video Guide: Automatic 2FA Code from Messages",
              "alt": "Video guide showing 2FA code suggested above the keyboard from Messages and filling the login field."
            }
          }
        ]
      },
      {
        "title": "Section 4: Best Practices for 2FA Management",
        "blocks": [
          {
            "type": "text",
            "text": "To keep Sam's \"Second Lock\" working perfectly, he should follow these three golden rules:"
          },
          {
            "type": "text",
            "text": "Guard Your \"Emergency Keys\" (Backup Codes): When Sam sets up 2FA for an account, the website will often show a list of 10-digit backup codes."
          },
          {
            "type": "text",
            "text": "Sam's Task: He should print these out and put them in a physical safe or a locked drawer in his desk."
          },
          {
            "type": "text",
            "text": "Why?: If Sam's phone is lost or broken, these codes are the only way to get back into his accounts without a long, difficult recovery process."
          },
          {
            "type": "text",
            "text": "Beware of \"MFA Fatigue\" (The Spam Trick): Sometimes, a hacker who has Sam's password will try to \"wear him down\" by sending dozens of 2FA requests to his phone in a row."
          },
          {
            "type": "text",
            "text": "The Rule: If Sam's phone starts buzzing with \"Sign-In Requested\" and he is not trying to log in, he must tap \"Don't Allow\" every single time."
          },
          {
            "type": "text",
            "text": "Don't get tired: Hackers hope you will get annoyed and just hit \"Allow\" to make the buzzing stop. Stay firm!"
          },
          {
            "type": "text",
            "text": "Backup Your \"Keymaker\" (Authenticator Apps): If Sam decides to use an app like Authy or Google Authenticator instead of text messages, he must ensure the app itself is backed up."
          },
          {
            "type": "text",
            "text": "The Step: Inside the app settings, Sam should look for \"Backup Password\" or \"Cloud Sync\". This ensures that if he gets a new phone, his \"Second Keys\" move with him."
          }
        ]
      }
    ],
    "reassurance": "Backup codes are your safety net. Keep them somewhere safe and you won't get locked out."
  },
  {
    "platform": "android",
    "slug": "app-permissions-android",
    "title": "App Permissions & Safety",
    "scenario": "Setting Boundaries for Your Digital Guests. The Elena Story: Elena downloaded a new Weather App to plan her garden. Suddenly, a box popped up asking for permission to see her Photos and Contacts. Elena thought, \"Why does a weather app need to see my grandkids' pictures?\" This module teaches Elena how to say No to nosy apps.",
    "estimatedMinutes": 22,
    "steps": [
      {
        "id": "1",
        "text": "What are App Permissions?: Your phone is like your home; apps are guests. Learn the key permissions—including Background App Refresh—and when each makes sense."
      },
      {
        "id": "2",
        "text": "The Rule of Least Access: Only give an app the bare minimum. If a request feels nosy, tap Don't Allow."
      },
      {
        "id": "3",
        "text": "Task: How to Take Back a Key (iPhone): Use Settings → Privacy & Security to review and turn off permissions app by app."
      },
      {
        "id": "4",
        "text": "App Download Safety: Check the developer, review counts, and red flags before you tap Get in the App Store."
      },
      {
        "id": "5",
        "text": "The Permission Request Checklist: Three questions to ask before you tap Allow on any new app."
      }
    ],
    "sections": [
      {
        "title": "Section 1: What are App Permissions?",
        "blocks": [
          {
            "type": "text",
            "text": "Think of your phone as your home. Apps are like guests. Some guests only need to stay in the hallway (Notifications), while others might ask to enter your office (Files) or your backyard (Location). Permissions are the keys you give them."
          },
          {
            "type": "text",
            "text": "The Key Permissions Explained"
          },
          {
            "type": "text",
            "text": "Location: Tells the app where you are. Essential for Maps, but a \"Calculator\" doesn't need it."
          },
          {
            "type": "text",
            "text": "Camera: Lets the app take photos. Needed for video calls, but suspicious for a \"Battery Saver\" app."
          },
          {
            "type": "text",
            "text": "Microphone: Lets the app hear you. Necessary for recording a memo, but shouldn't be \"on\" for a simple game."
          },
          {
            "type": "text",
            "text": "Contacts: Gives the app your friends' phone numbers. Be careful—some apps use this to send spam."
          },
          {
            "type": "text",
            "text": "Storage/Photos: Lets an app see your saved pictures. Only give this to apps you trust to handle your memories."
          },
          {
            "type": "text",
            "text": "Notifications: Lets the app \"beep\" or \"buzz\" to get your attention. Turn this off if an app is too noisy."
          },
          {
            "type": "text",
            "text": "Background App Refresh: This allows apps to check for new information (like weather updates or new emails) even when you aren't using them."
          }
        ]
      },
      {
        "title": "Section 2: The Rule of Least Access",
        "blocks": [
          {
            "type": "text",
            "text": "Elena's Golden Rule: Only give an app the bare minimum it needs to do its job."
          },
          {
            "type": "text",
            "text": "Example: A Pizza app needs your Location to deliver food, but it does not need your Camera."
          },
          {
            "type": "text",
            "text": "Elena's Action: If a request feels nosy, tap Don't Allow. If the app truly needs it to work, it will ask you again later with an explanation."
          }
        ]
      },
      {
        "title": "Section 3: Task: How to Take Back a \"Key\" (iPhone)",
        "blocks": [
          {
            "type": "text",
            "text": "If Elena gave an app permission by mistake, she can evict that app from her private data at any time."
          },
          {
            "type": "text",
            "text": "Path: Settings → Privacy & Security → [choose a category, e.g. Microphone or Camera]"
          },
          {
            "type": "text",
            "text": "Open Settings: Tap the grey Settings (gear) icon."
          },
          {
            "type": "text",
            "text": "Privacy & Security: Scroll down and tap Privacy & Security (look for the blue hand icon)."
          },
          {
            "type": "text",
            "text": "Choose a Room: Tap on a category, like Microphone or Camera."
          },
          {
            "type": "text",
            "text": "Review the List: You will see every app that has permission to use that feature."
          },
          {
            "type": "text",
            "text": "Turn it Off: Slide the green switch to grey for any app that doesn't belong there."
          },
          {
            "type": "media",
            "slot": {
              "type": "video",
              "description": "A slow-paced screen recording of an iPhone. It follows the path: Settings > Privacy & Security > Microphone. It shows a list of apps, and a finger toggles Off a game that was using the mic. Text overlay: You are the boss of your data.",
              "label": "Video Guide: Privacy & Security Permissions",
              "alt": "Video guide showing iPhone Settings, Privacy & Security, and turning off microphone access for an app."
            }
          }
        ]
      },
      {
        "title": "Section 4: App Download Safety: Judging Before Installing",
        "blocks": [
          {
            "type": "text",
            "text": "Before Elena taps Get in the App Store, she should look for these three Green Flags:"
          },
          {
            "type": "text",
            "text": "The Developer: Check if the name looks professional (for example, Google LLC or Microsoft)."
          },
          {
            "type": "text",
            "text": "Review Counts: Look for apps with thousands of reviews. If it only has two reviews and they look like bot talk, stay away."
          },
          {
            "type": "text",
            "text": "Red Flags: Watch out for misspelled names (like Face-book with a dash) or blurry, low-quality icons."
          }
        ]
      },
      {
        "title": "Section 5: The Permission Request Checklist",
        "blocks": [
          {
            "type": "text",
            "text": "Before Elena taps Allow on any new app, she should ask these three questions:"
          },
          {
            "type": "text",
            "text": "Does this app NEED this to work? (For example, does a flashlight need my contacts? No.)"
          },
          {
            "type": "text",
            "text": "Am I okay with this company seeing this?"
          },
          {
            "type": "text",
            "text": "Can I choose Allow Once? (This gives the key for today only, and the door locks again tomorrow.)"
          }
        ]
      }
    ],
    "safetyCallout": "You can turn permissions back on later if something stops working."
  },
  {
    "platform": "android",
    "slug": "software-updates-android",
    "title": "Software Updates & Habits",
    "scenario": "Updates fix security holes—like fixing a broken window latch. A simple monthly routine keeps you safe.",
    "estimatedMinutes": 12,
    "steps": [
      {
        "id": "1",
        "text": "Why Updates Matter: Updates patch holes in your phone's code. They fix security problems and keep your device running smoothly."
      },
      {
        "id": "2",
        "text": "Checking for Updates: Open Settings > Software Update. Tap 'Check for Update.' If one is available, install when on Wi-Fi and charging."
      },
      {
        "id": "3",
        "text": "Enabling Automatic Updates: Turn on 'Install Automatically' so updates happen overnight. Your phone will update while you sleep."
      },
      {
        "id": "4",
        "text": "The Monthly Safety Checklist: Once a month: check for updates, delete one unused app, confirm your cloud backup worked."
      }
    ],
    "afterCheckQuestion": "Did you check for updates and install any that were available?",
    "tip": "Updates are free and important. Don't skip them."
  },
  {
    "platform": "android",
    "slug": "scams-phishing-android",
    "title": "Recognising Scams & Phishing",
    "estimatedMinutes": 15,
    "steps": [],
    "hasInteractiveMessage": true
  },
  {
    "platform": "android",
    "slug": "public-wifi-browsing-android",
    "title": "Public Wi-Fi & Safe Browsing",
    "scenario": "Public Wi-Fi is convenient but not always safe. Learn when to browse and when to wait.",
    "estimatedMinutes": 12,
    "steps": [
      {
        "id": "1",
        "text": "Public Wi-Fi Risks: In a library or café, Wi-Fi is 'open'—others could see what you do. Browsing news? Safe. Logging into your bank? Wait until you're home."
      },
      {
        "id": "2",
        "text": "Recognising Secure Websites: Look at the address bar. 'https://' and a padlock icon mean the site is secure. No padlock? Don't enter passwords."
      },
      {
        "id": "3",
        "text": "What a VPN Is: A VPN creates a private tunnel through public Wi-Fi. In a VPN app, tap Connect—the shield turns from grey to blue when active."
      }
    ],
    "tip": "When in doubt, wait until you're on your home network."
  },
  {
    "platform": "android",
    "slug": "caches-cookies-clutter-android",
    "title": "Caches, Cookies & Digital Clutter",
    "scenario": "Clear the digital clutter. Your cache is like a pantry—sometimes it needs a clean-out.",
    "estimatedMinutes": 10,
    "steps": [
      {
        "id": "1",
        "text": "What Is a Cache?: The cache stores things you use often so the phone loads faster. Over time it can slow things down. Clearing it helps."
      },
      {
        "id": "2",
        "text": "Cookies & History: Clear your browsing data to remove digital footprints. In your browser settings, select 'Cookies' and 'History' to delete."
      },
      {
        "id": "3",
        "text": "Private Browsing Mode: Incognito or Private mode means the browser won't remember where you went. But your internet provider still knows—use it for privacy from others on your device."
      }
    ],
    "tip": "Clearing cache and cookies occasionally keeps your device running smoothly."
  }
];

export function getModuleBySlug(slug: string): ModuleData | undefined {
  return MODULES.find((m) => m.slug === slug);
}
