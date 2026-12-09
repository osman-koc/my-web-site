import { sharedMetadata } from '@/lib/shared-metadata';
import {
    PlayIcon,
    AppleIcon,
    CalendarIcon
} from "lucide-react";

export default function AppPolicyPage_English() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Privacy Policy and Terms of Use</h1>
            <hr />
            <p>
                The privacy policy and terms of use stated herein apply to all mobile applications of Osman KOÇ published on Google Play Store and IOS App Store. By installing these applications on your mobile device, you are deemed to have accepted the privacy policy and terms of use contained in this text. If you do not accept these terms, do not install these applications on your mobile device.
            </p>

            <ul className="list-disc pl-4 pt-2">
                <li>
                    Except where explicitly stated in the relevant application item, our applications do not collect any personal information belonging to you and do not make any request from you in this direction.
                </li>
                <li>
                    The location permission requested in the application named "Getmar" is for the purpose of showing the markets close to the location on the map. This location information is not recorded anywhere and is not shared with any location. There is no obligation to give permission for the location, the user may not allow the location if they wish. If the location is not allowed or is switched off, the programme provides a general map view.
                </li>
                <li>
                    The "BabySleeper" application is an application developed for families and children and does not store any data; it has a commitment to comply with the Play Family Policy.
                </li>
                <li>
                    The "Whistle SOS" app is an all-ages app developed for relief purposes and does not store any data; it has a commitment to comply with the Play Family Policy.
                </li>
                <li>
                    The "Simple ToDo" application stores user data (e-mail, password, to-do list) in the Firebase structure provided by Google. The data is not processed for either short or long periods of time. No personal data, including user device information, is stored.
                </li>
                <li>
                    No personal data, including user device information, is stored in the "Random Quotes" application.
                </li>
                <li>
                    The "Dırdır" application uses anonymous authentication provided by Firebase — no personal information such as name, email address, or phone number is collected. Task data (titles, notes, completion status) and optional proof photos are stored in Firebase Firestore and Storage and are only accessible to the two paired users involved in the task. A device push notification token is stored solely to deliver task reminders you have configured. No advertising SDKs or third-party tracking tools are used.
                </li>
                <li>
                    The "Pafit – Gym Management" application uses phone-number based Firebase OTP authentication. For account and gym membership management, it stores phone number, role (trainee/trainer), display name, optional profile photo, package, appointment, attendance/check-in records, and notification preferences. Camera permission is used only to scan QR codes for check-ins; camera images are not recorded. A push notification token is stored only to send package, appointment, and operational reminders. Data is isolated within the affiliated gym/tenant. When account deletion is requested, personal data is removed; training history and package records may be retained by the gym for accounting or legal record purposes. No advertising SDKs or third-party tracking tools are used.
                </li>
                <li>
                    The "Math Puzzle / İşlem Bulmaca" game uses Firebase authentication, App Check, Firestore, and Cloud Functions. It stores an account identifier, chosen username, avatar, country, language, submitted puzzle attempts, progress, scores, and request-safety records. If a player chooses email account recovery, Firebase also processes that email address and its sign-in links. The leaderboard shows usernames, built-in avatars, and scores; it does not display the selected country or internal account identifier. Gameplay progress and pending score submissions are also kept on the device for offline play and synchronized when service is available. Players can report or hide a leaderboard entry and delete their account in the app. Account deletion removes the account and its associated server and local profile and progress records. The current game has no advertising or cross-app tracking.
                </li>
                <li>
                    The "Word Puzzle / Kelime Bulmaca" game uses Firebase authentication, App Check, Firestore, and Cloud Functions. It stores an account identifier, chosen username, avatar, country, language, submitted puzzle attempts, progress, scores, and request-safety records. If a player chooses email account recovery, Firebase also processes that email address and its sign-in links. The leaderboard shows usernames, built-in avatars, and scores; it does not display the selected country or internal account identifier. Gameplay progress and pending score submissions are also kept on the device for offline play and synchronized when service is available. Players can report or hide a leaderboard entry and delete their account in the app. Account deletion removes the account and its associated server and local profile and progress records. The current game has no advertising or cross-app tracking.
                </li>
                <li>
                    The "BabyAI" virtual baby game has no accounts; game progress, the nickname, selected photos and generated images are stored only on the device. Photos are optional. A free option cuts the face out on the device. If the player buys the AI character and gives explicit consent, a reduced copy of the photo is sent through our server to OpenAI (United States) to generate character images; our server does not store photos or images, and OpenAI does not train on API data and may retain it for up to 30 days. Face data is only used to place eyes, mouth and accessories; no identification or biometric template is created. Purchases are processed by Apple; RevenueCat receives an anonymous customer identifier, product, transaction number and basic device information, and our server keeps the anonymous identifier, transaction number and number of generated images. Optional rewarded ads are provided by Google AdMob and requested as child-directed, G-rated and non-personalised; Google may process technical data such as IP address, device identifiers and ad interactions. The app does not track users across apps. Children should use the app under parental supervision and only parents or guardians may add a child's photo or make purchases. All on-device data can be deleted in Settings; uninstalling also removes it.
                </li>
                <li>
                    The "RouteGuess / Varış Tahmini" game plays on the device and creates an anonymous guest account with Google Firebase (Authentication, App Check, Cloud Firestore and Cloud Functions, data stored in the European Union); no email, password or real name is requested. The chosen username, avatar, country and language, Daily Challenge guesses and points, and name reports or player blocks are stored on the server. Username, avatar, country and Daily points appear on public rankings. Stats, level, streak and recently played routes stay on the device. There is no advertising, analytics, crash reporting or tracking, and daily reminders are local notifications. Terms: there is zero tolerance for objectionable content or abusive players; offensive, hateful, sexual, threatening or impersonating names, cheating and harassment are not allowed. Any player can report a name or block a player; every report and block is acted on within 24 hours, and an offending name is removed and its account banned from the rankings. Profile → Delete account removes the account and its server data; if you cannot open the app, request deletion by e-mail with your username. The standard Apple Licensed Application End User License Agreement also applies. Map data © OpenStreetMap contributors.
                </li>
            </ul>

            <p>
                We always show the necessary care and sensitivity to publish quality and useful applications. However, we make no commitment that the content in our applications will meet your expectations, be useful to you or contain accurate information. We present the applications as they are. For this reason, you agree that you cannot hold Osman KOÇ responsible for any negative situation arising from our applications.
            </p>
            <p>
                We strive to the extent necessary to take all measures that can be taken for the security of these applications and fulfil our obligations under the Google Play Developer Programme Policies agreement. However, the internet and digital environments are not sufficiently secure areas. Therefore, we do not guarantee that we will provide you with a one hundred per cent secure service. Our applications are only available on Google Play Store and IOS App Store. In the event that these applications are available on another platform without our knowledge, Osman KOÇ cannot be held responsible for the downloads to be made from here.
            </p>
            <p>
                These applications may contain advertisements and links belonging to third parties. You agree that Osman KOÇ cannot be held responsible for the nature, content, security or damages that may arise from these third-party advertisements and links. You can learn how to adjust your settings regarding the advertisements published by Google on the <a href="https://www.google.com/settings/ads">advertisement settings</a> page.
            </p>
            <p>
                All kinds of copyrights regarding all content consisting of audio, written and visual elements and software in these applications belong to Osman KOÇ. Any of our applications or the copyrighted content of these applications; copying, reproducing, republishing, republishing, disassembling, re-publicising, etc. You agree that you will not take actions.
            </p>
            <p>
                You can send your opinions and suggestions regarding the conditions specified herein to {sharedMetadata.email} e-mail address.
            </p>
            <p>
                Osman KOÇ reserves the right to make changes to this Privacy Policy and Terms of Use text. Changes made will take effect immediately. We indicate the date we make changes as the "last update date" at the bottom.
            </p>
            <p>
            </p>
            <hr />

            <div className='row md-12'>
                <div><b>Store Links: </b></div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <a href={sharedMetadata.urls.playStore} target='_blank'>
                        <PlayIcon size={16} /> Play Store
                    </a>
                    <b>&nbsp;&nbsp;</b>
                    <a href={sharedMetadata.urls.appStore} target='_blank'>
                        <AppleIcon size={16} /> AppStore
                    </a>
                </div>
            </div>
            <br />
            <div className='row md-12'>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <CalendarIcon size={16} />
                    <b>Last Update Date:</b>
                    <span>07/12/2026</span>
                </div>
            </div>

        </div>
    );
}
