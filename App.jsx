import "./App.css";
import GameCard from "./components/GameCard";
import FriendCard from "./components/FriendCard";

function App() {
  return (
    <div className="profile-root">
      <div className="frame1">
        <div className="frame2" />

        <div className="hero-card">
          <div className="hero-avatar" />
          <div className="hero-name">Kylie</div>
          <div className="hero-pill">IGN: Iced Kohi</div>
          <div className="hero-socials"></div>
          <div className="hero-ign sr-only">IGN: IcedKohi</div>
          <div className="chip chip-adventure">Adventure</div>
          <div className="chip chip-action">Action</div>
          <div className="chip chip-casual">Casual</div>
        </div>

        <div className="milestones-card">
          <div className="milestones-title">Milestones</div>
          <div className="milestone m-seeds">6/8 Divine Seeds</div>
          <div className="milestone m-peak">Peak Rant in Valorant</div>
          <div className="milestone m-elite">EliteMaster 1 in Crk</div>
          <div className="milestone m-achievements">
            Ar. 55 Achievements: 496
          </div>
          <div className="event-title">Earnest Wish Season</div>
        </div>

        <div className="ms-img-1" />
        <div className="ms-img-2" />
        <div className="ms-img-3" />
        <div className="ms-img-4" />
        <div className="ms-img-5" />
        <div className="ms-img-6" />
        <div className="ms-img-7" />
        <div className="ms-img-8" />
        <div className="ms-img-9" />

        <div className="recently-played-title">Recently Played</div>

        <div className="recently-left-ornament" />
        <div className="recently-left-ornament2" />
        <div className="recently-right-ornament" />
        <div className="recently-right-ornament2" />
        <div className="Profilepic" />

        <div className="recently-row">
          <GameCard
            title="Grow a Garden"
            subtitle="IGN: Kaiden_Spade"
            meta={[
              "Farm Level: 9",
              "Divine Seeds: 6",
              "Started Playing: 2025",
              "Divine Pets: 7",
            ]}
          />
          <GameCard
            title="CookieRun Kingdom"
            subtitle="IGN: AidenGray"
            meta={[
              "Kingdom Level: 63",
              "Arena Rank: Elite V",
              "Started Playing: 2021",
              "Server: Pure Vanilla",
            ]}
          />
          <GameCard
            title="Genshin Impact"
            subtitle="IGN: Aiden_N | Server: Asia"
            meta={[
              "Days Active: 197",
              "Main Dps: Arlecchino",
              "Started Playing: 2022",
              "Server: Asia",
            ]}
          />
          <GameCard
            title="Valorant"
            subtitle="IGN: Iced Kohi"
            meta={[
              "Peak Rank: Plat 1",
              "Main role: Initiator / Controller",
              "Started Playing: 2022",
            ]}
          />
          <GameCard
            title="Rainbow Friends"
            subtitle="IGN: Kaiden_Spade"
            meta={[
              "Cleared: 11 times",
              "Chap Completed: Chapter 1 and 2",
              "Started Playing: 2023",
            ]}
          />
          <GameCard
            title="Shawarma Legend"
            subtitle="Restaurant"
            meta={[
              "Restaurant Day Reached: 93",
              "Game Progress: 90%",
              "Restaurant Upgrades: 34/36",
              "Started Playing: 2024",
            ]}
          />
        </div>

        <div className="friends-card">
          <div className="friends-title">Friends</div>
          <div className="friends-search">
            <input className="friends-input" placeholder="" />
            <div className="friends-search-icon" />
            <div className="friends-add-icon" />
          </div>
         
          <FriendCard name="Cloe" isOnline />
          <FriendCard name="Bekah" isOnline />
          <FriendCard name="Jhen" isOnline />
          <FriendCard name="Isabel" isOnline={false} />
          <FriendCard name="Reign" isOnline={false} />
          <FriendCard name="Kylie" isOnline />
        </div>
      </div>
    </div>
  );
}

export default App;
