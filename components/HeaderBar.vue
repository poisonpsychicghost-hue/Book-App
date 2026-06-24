<template>
    <nav class="header-bar">
      <div class="left-bar">
        <button @click="$emit('showPrefs')">Settings</button>
        <button @click="$emit('showLookup')">Search</button>
        <button @click="$emit('showFavorites')">Favorites</button>
        <button @click="$emit('showWishlist')">Wishlist</button>
      </div>
      <div class="center-bar">
        <p v-if="prefs.isLoggedIn">Welcome, {{ prefs.userName }}</p>
      </div>
      <div class="right-bar">
        <button @click="$emit('toggleTheme')">Theme</button>
        <button @click="$emit('login')">Login</button>
      </div>
    </nav>
</template>

<script setup>
import { useUserPrefsStore } from '~/stores/userPrefs';

const prefs = useUserPrefsStore()

defineEmits([
    'showPrefs',
    'showLookup',
    'showFavorites',
    'showWishlist',
    'login',
    'toggleTheme'
])
</script>

<style scoped>
.header-bar {
  /* Patinated brass housing — warm dark gold, aged surface */
  background: linear-gradient(
    180deg,
    #c8a84b 0%,       /* --color-binding-mid: brass highlight */
    #8a6a1f 40%,      /* mid brass, aged */
    #5c4510 100%      /* deep patina shadow at bottom edge */
  );
  border-bottom: 2px solid var(--color-brass-deep);
  box-shadow: var(--box-shadow-header);
  border-radius: var(--radius-header);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--padding-m) var(--padding-l);
  gap: var(--space-l);
  max-width: 1200px;
  margin: 0 auto var(--space-xl);
  flex-wrap: wrap;
}

/* — Left + Right button groups — */
.left-bar,
.right-bar {
  display: flex;
  gap: var(--space-m);
  align-items: center;
  flex-wrap: wrap;
}

/* — Center brass nameplate — */
.center-bar {
  flex: 1;
  text-align: center;
  color: var(--color-binding-mid);
  font-family: var(--font-serif-1);
  font-size: var(--font-size-s);
  font-style: italic;
  letter-spacing: 0.04em;
  text-shadow: 0 1px 3px #0006;  /* recessed engraving effect */
  min-width: 0;                   /* prevents flex overflow */
}

/* — Tesla Tube Light Buttons —
   Glass cylinders mounted in brass housing.
   Cold electric blue plasma at rest.
   Brightens on hover — tube filling with light.
   These styles are EXCLUSIVE to HeaderBar. */
.header-bar button {
  background: linear-gradient(
    180deg,
    rgba(184, 204, 255, 0.25) 0%,  /* glass sheen at top */
    var(--color-tube-idle) 30%,     /* tube plasma body */
    rgba(121, 170, 255, 0.7) 100%   /* fade at base */
  );
  border: 1px solid rgba(184, 204, 255, 0.4);  /* glass edge */
  border-radius: var(--radius-pill);
  color: #f0f4ff;
  font-family: var(--font-sans-2);
  font-size: var(--font-size-s);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: var(--padding-xs) var(--padding-m);
  margin: 0;
  /* Ambient tube glow at rest */
  box-shadow:
    0 0 8px var(--color-tube-shadow),
    inset 0 0 2px rgba(184, 204, 255, 0.6);
  text-shadow: 0 0 8px rgba(184, 204, 255, 0.8);
  transition: background var(--transition-base),
              box-shadow var(--transition-base),
              color var(--transition-base);
}

/* Tube brightens on hover — light fills the glass */
.header-bar button:hover,
.header-bar button:focus-visible {
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.6) 0%,     /* glass overexposed at top */
    var(--color-tube-bright) 40%,     /* plasma brightens */
    var(--color-tube-idle) 100%
  );
  color: #ffffff;
  box-shadow:
    0 0 18px var(--color-tube-glow),        /* bloom spreads outward */
    inset 0 0 6px rgba(255, 255, 255, 0.5); /* inner glass flare */
  text-shadow: 0 0 12px #ffffff;
  outline: none;
}

.header-bar button:active {
  box-shadow:
    0 0 8px var(--color-tube-shadow),
    inset 0 0 2px rgba(184, 204, 255, 0.4);
}

/* ============================================
   MOBILE — Three distinct rows
   Row 1: Nav buttons (left-bar)
   Row 2: Welcome nameplate (center-bar)
   Row 3: Login + Theme (right-bar)
   ============================================ */
@media (max-width: 700px) {
  .header-bar {
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-s);
    padding: var(--padding-s) var(--padding-m);
    margin-left: var(--space-s);
    margin-right: var(--space-s);
  }

  /* Row 1: Nav buttons */
  .left-bar {
    justify-content: center;
    gap: var(--space-s);
    width: 100%;
  }

  /* Row 2: Welcome nameplate */
  .center-bar {
    text-align: center;
    width: 100%;
    padding: var(--padding-xs) 0;
    border-top: 1px solid rgba(200, 168, 75, 0.2);
    border-bottom: 1px solid rgba(200, 168, 75, 0.2);
  }

  /* Row 3: Login + Theme */
  .right-bar {
    justify-content: center;
    gap: var(--space-s);
    width: 100%;
  }

  .header-bar button {
    font-size: var(--font-size-xs);
    padding: var(--padding-xs) var(--padding-s);
  }
}
</style>