import{c as $,r as h,j as s,e as Ae,u as O,E as dn,F as Mn,t as u,G as un,B as le,H as qe,I as Se,J as Q,K as cn,M as pe,x as In,N as $n,Q as Un,W as De,U as ze,V as Hn,O as Be,s as pn,Y as Fn,D as Wn,Z as Vn,_ as Kn,$ as Jn,A as Zn,o as Qn,z as Yn,a0 as Xn}from"./main-DNINHLkz.js";import{P as mn}from"./PlanetViewer-CGJINtvs.js";import{bP as et,bQ as nt,bR as tt,bS as at,bT as st,as as rt,aq as it,ar as ot}from"./Planet-Cn8gRbBf.js";import"./PlanetBaker-C6rLM_Vh.js";import"./PlanetRenderer-DZsPZF87.js";const B={mode:{domain:"planet",group:"General",label:"mode",type:"string",default:"planet",description:"Body type: 'planet' (terrestrial), 'gas' or 'star'. Prefer the Planet `type` option."},renderVersion:{domain:"planet",group:"General",label:"renderVersion",type:"number",default:3,description:"Look-model version of the parameter set (used to migrate old studio projects). Leave as is."},starTemperature:{domain:"star",group:"Photosphere",label:"Temperature",type:"number",default:5772,description:"Effective temperature (K) — the Sun",min:2e3,max:3e4,step:100},starTint:{domain:"star",group:"Colors",label:"Tint",type:"color",default:[1,.98,.7],description:"Artistic filter over the blackbody colour: a real 5772 K disc is a pale peach-white on screen; this warms it toward the familiar golden Sun"},starBrightness:{domain:"star",group:"Photosphere",label:"Brightness",type:"number",default:1,description:"Emitted radiance (drives glare / bloom)",min:.2,max:5,step:.05},starNoiseScale:{domain:"star",group:"Convection",label:"Granule scale",type:"number",default:3,description:"Granulation scale — Size of the convection cells (larger = smaller cells)",min:.5,max:8,step:.1},starTurbulence:{domain:"star",group:"Convection",label:"Network",type:"number",default:.6,description:"Supergranulation network / mottling",min:0,max:1.5,step:.05},starGranules:{domain:"star",group:"Convection",label:"Granulation",type:"number",default:.9,description:"Granulation contrast — Contrast between bright cells and dark lanes",min:0,max:1.5,step:.05},starFlowSpeed:{domain:"star",group:"Convection",label:"Flow speed",type:"number",default:1,description:"Convection + rotation speed",min:0,max:3,step:.05},starFaculae:{domain:"star",group:"Convection",label:"Faculae",type:"number",default:.8,description:"Bright network toward the limb — Bright magnetic network, strongest toward the limb",min:0,max:1.5,step:.05},starSpotsEnabled:{domain:"star",group:"Sunspots",label:"Sunspots",type:"boolean",default:!0,description:"Render sunspots."},starSpots:{domain:"star",group:"Sunspots",label:"Amount",type:"number",default:.4,description:"Sunspot coverage — Magnetic activity: spot coverage in the active belts",min:0,max:1,step:.05},starSpotScale:{domain:"star",group:"Sunspots",label:"Region size",type:"number",default:2.4,description:"Active-region size (frequency) — Frequency of the active regions (larger = smaller groups)",min:.5,max:8,step:.1},starLimbDarken:{domain:"star",group:"Photosphere",label:"Limb darkening",type:"number",default:1,description:"1 = solar limb darkening — 1 = solar; the limb also reddens",min:0,max:1.5,step:.05},starBloom:{domain:"star",group:"Glare",label:"Bloom",type:"number",default:1,description:"Glare / bloom strength — Glare spreading from the overexposed disc",min:0,max:3,step:.05},starPulseAmount:{domain:"star",group:"Motion",label:"Pulse amount",type:"number",default:0,description:"Radius breathing (pulsating variables)",min:0,max:.08,step:.002},starPulseSpeed:{domain:"star",group:"Motion",label:"Pulse speed",type:"number",default:1.2,description:"Speed of the radius breathing (starPulseAmount).",min:0,max:4,step:.1},starCoronaEnabled:{domain:"star",group:"Corona",label:"Corona",type:"boolean",default:!0,description:"Render the corona / streamers around the disc."},starCoronaColor:{domain:"star",group:"Colors",label:"Corona",type:"color",default:[1,.94,.86],description:"Corona"},starCoronaSize:{domain:"star",group:"Corona",label:"Size",type:"number",default:.6,description:"Halo extent (fraction of radius) — Extent of the outer corona",min:0,max:1.5,step:.05},starCoronaStrength:{domain:"star",group:"Corona",label:"Strength",type:"number",default:.6,description:"Strength",min:0,max:2,step:.05},starFlares:{domain:"star",group:"Corona",label:"Streamers",type:"number",default:.7,description:"Streamer contrast in the corona — Contrast of the radial streamers",min:0,max:1.5,step:.05},starProminences:{domain:"star",group:"Limb",label:"Prominences",type:"number",default:.5,description:"Limb prominences — Glowing plasma loops rising off the limb",min:0,max:1.5,step:.05},starChromoColor:{domain:"star",group:"Colors",label:"Chromosphere",type:"color",default:[1,.3,.22],description:"H-alpha chromosphere / prominences"},gasBandCount:{domain:"gas",group:"Bands",label:"Band count",type:"number",default:18,description:"Belts + zones, pole to pole",min:2,max:32,step:1},gasContrast:{domain:"gas",group:"Bands",label:"Contrast",type:"number",default:.6,description:"Belt / zone contrast — Brightness difference between dark belts and bright zones",min:0,max:1,step:.05},gasBandWarp:{domain:"gas",group:"Bands",label:"Waviness",type:"number",default:.5,description:"Band edge waviness — How much the band edges meander",min:0,max:1.5,step:.05},gasWarp:{domain:"gas",group:"Flow",label:"Turbulence",type:"number",default:.75,description:"Eddy turbulence in the shear zones — Eddies in the shear zones between belts and zones",min:0,max:1.5,step:.05},gasScale:{domain:"gas",group:"Flow",label:"Eddy scale",type:"number",default:3,description:"Eddy size (frequency) — Frequency of the turbulent eddies",min:.8,max:8,step:.1},gasFlowSpeed:{domain:"gas",group:"Flow",label:"Flow speed",type:"number",default:1,description:"Jet + churn speed — Zonal jet + churn speed",min:0,max:3,step:.05},gasPolarHaze:{domain:"gas",group:"Bands",label:"Polar haze",type:"number",default:.55,description:"Polar region extent / haze — Banding dissolves into cyclones under a haze toward the poles",min:0,max:1,step:.05},gasLimb:{domain:"gas",group:"Body",label:"Limb darkening",type:"number",default:.5,description:"Minnaert limb darkening",min:0,max:1,step:.05},gasTilt:{domain:"gas",group:"Body",label:"Axial tilt",type:"number",default:8,description:"Axial tilt (degrees) — Tilt of the spin axis (and the ring plane), degrees",min:0,max:90,step:.5},gasStormsEnabled:{domain:"gas",group:"Storms",label:"Storms",type:"boolean",default:!0,description:"Render the great spot and the small storm ovals."},gasGreatSpot:{domain:"gas",group:"Storms",label:"Great spot",type:"number",default:.65,description:"Great storm size (0 = none) — Size of the giant anticyclone (0 = none)",min:0,max:1,step:.05},gasStorms:{domain:"gas",group:"Storms",label:"Oval count",type:"number",default:.5,description:"Small oval count — Number of smaller vortices (white ovals, dark barges)",min:0,max:1,step:.05},gasStormScale:{domain:"gas",group:"Storms",label:"Oval size",type:"number",default:1,description:"Small oval size",min:.3,max:3,step:.05},gasColorZone:{domain:"gas",group:"Cloud colors",label:"Zones",type:"color",default:[.82,.74,.6],description:"Bright zone colour (sRGB albedo)."},gasColorBelt:{domain:"gas",group:"Cloud colors",label:"Belts",type:"color",default:[.56,.4,.29],description:"Dark belt colour (sRGB albedo)."},gasColorAccent:{domain:"gas",group:"Cloud colors",label:"Accent",type:"color",default:[.68,.38,.23],description:"Turbulent eddy accent colour (sRGB albedo)."},gasColorStorm:{domain:"gas",group:"Cloud colors",label:"Great spot",type:"color",default:[.7,.33,.2],description:"Storm / great spot colour (sRGB albedo)."},gasColorPolar:{domain:"gas",group:"Cloud colors",label:"Polar haze",type:"color",default:[.52,.53,.56],description:"Polar region colour (sRGB albedo)."},gasAtmoColor:{domain:"gas",group:"Atmosphere",label:"Scattering tint",type:"color",default:[.55,.68,1],description:"High haze Rayleigh tint"},gasAtmoStrength:{domain:"gas",group:"Atmosphere",label:"Density",type:"number",default:.15,description:"Air above the cloud tops",min:0,max:2,step:.05},gasAtmoHaze:{domain:"gas",group:"Atmosphere",label:"Haze",type:"number",default:.5,description:"Aerosol haze (Mie)",min:0,max:1,step:.05},gasRingsEnabled:{domain:"gas",group:"Rings",label:"Rings",type:"boolean",default:!1,description:"Render the ring system."},gasRingInner:{domain:"gas",group:"Rings",label:"Inner radius",type:"number",default:1.25,description:"X radius — Inner edge, in planet radii",min:1.05,max:3,step:.01},gasRingOuter:{domain:"gas",group:"Rings",label:"Outer radius",type:"number",default:2.25,description:"Outer edge, in planet radii",min:1.2,max:4,step:.01},gasRingOpacity:{domain:"gas",group:"Rings",label:"Opacity",type:"number",default:1,description:"Optical depth scale",min:0,max:2,step:.02},gasRingColor:{domain:"gas",group:"Rings",label:"Color",type:"color",default:[.86,.8,.69],description:"Ring particle colour (sRGB albedo)."},seed:{domain:"planet",group:"General",label:"seed",type:"number",default:1337,description:"Random seed: every procedural field (terrain, clouds, bands, spots) derives from it."},radius:{domain:"planet",group:"Planet",label:"Radius",type:"number",default:2e3,description:"Planet radius in local units (world units at scale 1).",min:600,max:6e3,step:50},heightScale:{domain:"planet",group:"Planet",label:"Height scale",type:"number",default:80,description:"Terrain relief: height of the highest peaks above the base radius, in local units.",min:20,max:400,step:5},seaLevel:{domain:"planet",group:"Planet",label:"Sea level",type:"number",default:.42,description:"Sea level, as a fraction of heightScale above the base radius.",min:0,max:.9,step:.01},noiseScale:{domain:"planet",group:"Noise",label:"Scale",type:"number",default:2.6,description:"Base frequency of the continent noise (higher = more, smaller landmasses).",min:.5,max:8,step:.1},octaves:{domain:"planet",group:"Noise",label:"Octaves",type:"number",default:6,description:"Compile-time define (material rebuild) — Rebuilds the shaders",min:3,max:8,step:1,structural:!0},persistence:{domain:"planet",group:"Noise",label:"Persistence",type:"number",default:.52,description:"Amplitude falloff between noise octaves (higher = rougher terrain).",min:.3,max:.7,step:.01},lacunarity:{domain:"planet",group:"Noise",label:"Lacunarity",type:"number",default:2.05,description:"Frequency step between noise octaves.",min:1.5,max:3,step:.05},warp:{domain:"planet",group:"Noise",label:"Warp",type:"number",default:.65,description:"Domain warp strength: folds and twists coastlines and ranges.",min:0,max:2,step:.05},ridge:{domain:"planet",group:"Mountains & craters",label:"Ridge",type:"number",default:.55,description:"Strength of the ridged mountain ranges along tectonic belts.",min:0,max:1.5,step:.05},mountainScale:{domain:"planet",group:"Mountains & craters",label:"Ridge scale",type:"number",default:2.4,description:"Frequency of the mountain ridges.",min:1,max:6,step:.1},craters:{domain:"planet",group:"Mountains & craters",label:"Craters",type:"number",default:0,description:"Impact crater amount (0 = none).",min:0,max:1,step:.05},craterScale:{domain:"planet",group:"Mountains & craters",label:"Crater scale",type:"number",default:6,description:"Crater frequency (higher = smaller craters).",min:2,max:16,step:.5},continents:{domain:"planet",group:"Noise",label:"Continents",type:"number",default:.75,description:"Shapes broad ocean basins and coherent landmasses (Earth-like hypsometry).",min:0,max:1,step:.05},erosion:{domain:"planet",group:"Mountains & craters",label:"Erosion",type:"number",default:.5,description:"Drainage network cut into slopes (branching gullies), seen up close (0 = off) — Wears steep flanks into smooth slopes and cuts drainage gullies; crests keep their detail",min:0,max:1,step:.05},sunAzimuth:{domain:"planet",group:"Lighting",label:"Sun azimuth",type:"number",default:100,description:"Degrees (3/4 light from the default camera)",min:0,max:360,step:1},sunElevation:{domain:"planet",group:"Lighting",label:"Sun elevation",type:"number",default:18,description:"Sun elevation",min:-30,max:90,step:1},sunIntensity:{domain:"planet",group:"Lighting",label:"Sun intensity",type:"number",default:1,description:"Sun intensity",min:.2,max:2.5,step:.05},ambient:{domain:"planet",group:"Lighting",label:"Sky light",type:"number",default:.25,description:"Sky light strength — Diffuse light from the sky dome (fades out on the night side)",min:0,max:.8,step:.02},exposure:{domain:"planet",group:"Lighting",label:"Exposure",type:"number",default:1,description:"Camera exposure before the filmic tone map",min:.3,max:3,step:.05},toonEnabled:{domain:"planet",group:"Stylized shading",label:"Toon bands",type:"boolean",default:!1,description:"Optional cartoon banding of the sun term"},toonBands:{domain:"planet",group:"Stylized shading",label:"Bands",type:"number",default:4,description:"Bands",min:2,max:8,step:1},toonSoftness:{domain:"planet",group:"Stylized shading",label:"Band softness",type:"number",default:.06,description:"Band softness",min:0,max:.3,step:.005},bandSoftness:{domain:"planet",group:"Surface palette",label:"Biome blend",type:"number",default:.05,description:"Biome transition width — Width of the transitions between biomes",min:.005,max:.2,step:.005},snowLine:{domain:"planet",group:"Snow & poles",label:"Snow line",type:"number",default:.62,description:"0..1 height above sea where snow starts (equator) — Altitude where snow starts at the equator (drops toward the poles)",min:.1,max:1.2,step:.02},polarCaps:{domain:"planet",group:"Snow & poles",label:"Polar ice",type:"number",default:.55,description:"0..1 extent of polar ice (land + sea ice) — Extent of the polar ice sheets and sea ice",min:0,max:1,step:.05},biomeAmount:{domain:"planet",group:"Climate",label:"Biome amount",type:"number",default:1,description:"0 = plain altitude ramp, 1 = full biome map",min:0,max:1,step:.05},tempBias:{domain:"planet",group:"Climate",label:"Temperature",type:"number",default:0,description:"-1 frozen .. +1 scorching — Shifts the whole planet colder or hotter",min:-1,max:1,step:.05},moistureScale:{domain:"planet",group:"Climate",label:"Moisture scale",type:"number",default:2,description:"Frequency of the moisture field",min:.5,max:5,step:.1},bioTundra:{domain:"planet",group:"Cold biomes",label:"Tundra (dry)",type:"color",default:[.42,.4,.32],description:"Cold + dry biome colour (sRGB albedo)."},bioSteppe:{domain:"planet",group:"Cold biomes",label:"Steppe (mid)",type:"color",default:[.48,.46,.3],description:"Cold + mid-moisture biome colour (sRGB albedo)."},bioTaiga:{domain:"planet",group:"Cold biomes",label:"Taiga (wet)",type:"color",default:[.15,.22,.14],description:"Cold + wet biome colour (sRGB albedo)."},bioShrub:{domain:"planet",group:"Temperate biomes",label:"Shrubland (dry)",type:"color",default:[.5,.44,.3],description:"Temperate + dry biome colour (sRGB albedo)."},bioDesert:{domain:"planet",group:"Hot biomes",label:"Desert (dry)",type:"color",default:[.82,.68,.48],description:"Hot + dry biome colour (sRGB albedo)."},bioSavanna:{domain:"planet",group:"Hot biomes",label:"Savanna (mid)",type:"color",default:[.55,.48,.28],description:"Hot + mid-moisture biome colour (sRGB albedo)."},bioJungle:{domain:"planet",group:"Hot biomes",label:"Jungle (wet)",type:"color",default:[.09,.19,.07],description:"Hot + wet biome colour (sRGB albedo)."},biomeVariety:{domain:"planet",group:"Climate",label:"Regional biomes",type:"number",default:1,description:"Regional Earth biomes: rainforest, red desert, salt pans, wetlands, alpine (0 = off) — Earth-like extras: temperate rainforest, red rock desert, salt pans, wetlands, alpine meadows",min:0,max:1,step:.05},biomeNatural:{domain:"planet",group:"Climate",label:"Natural colours",type:"number",default:0,description:"Natural colours: biomes grade into one another, vegetation thins with drought and altitude, quiet coasts (0 = flat biome colours)",min:0,max:1,step:.05},bioRainforest:{domain:"planet",group:"Regional biomes",label:"Temperate rainforest",type:"color",default:[.08,.17,.1],description:"Temperate rainforest (cool, very wet)"},bioRockDesert:{domain:"planet",group:"Regional biomes",label:"Red rock desert",type:"color",default:[.66,.42,.27],description:"Red rock / gravel desert (hot, dry uplands)"},bioSaltFlat:{domain:"planet",group:"Regional biomes",label:"Salt pans",type:"color",default:[.86,.84,.8],description:"Salt pans (driest interior lowlands)"},bioWetland:{domain:"planet",group:"Regional biomes",label:"Wetlands",type:"color",default:[.22,.28,.16],description:"Marshes (wet, flat lowlands by the sea)"},bioAlpine:{domain:"planet",group:"Regional biomes",label:"Alpine meadows",type:"color",default:[.46,.5,.3],description:"Alpine meadows (above the tree line)"},colDeep:{domain:"planet",group:"Ocean",label:"Deep water",type:"color",default:[.02,.075,.17],description:"Deep-water body colour (scattering)"},colShallow:{domain:"planet",group:"Ocean",label:"Shallow tint",type:"color",default:[.3,.74,.74],description:"Tint after one clarity depth of water"},colSand:{domain:"planet",group:"Surface palette",label:"Sand",type:"color",default:[.78,.71,.56],description:"Beach / low coast colour (sRGB albedo)."},colGrass:{domain:"planet",group:"Temperate biomes",label:"Grassland (mid)",type:"color",default:[.3,.38,.17],description:"Temperate grassland colour (sRGB albedo)."},colForest:{domain:"planet",group:"Temperate biomes",label:"Forest (wet)",type:"color",default:[.15,.24,.11],description:"Temperate forest colour (sRGB albedo)."},colRock:{domain:"planet",group:"Surface palette",label:"Rock",type:"color",default:[.42,.38,.34],description:"Bare rock / cliff colour (sRGB albedo)."},colSnow:{domain:"planet",group:"Surface palette",label:"Snow & ice",type:"color",default:[.93,.95,.97],description:"Snow and ice colour (sRGB albedo)."},colFoam:{domain:"planet",group:"Foam",label:"Foam",type:"color",default:[.92,.95,.96],description:"Surf foam / sea ice crust colour (sRGB albedo)."},treesEnabled:{domain:"planet",group:"Trees",label:"Trees",type:"boolean",default:!0,description:"Trees"},treeDensity:{domain:"planet",group:"Trees",label:"Density",type:"number",default:.9,description:"Forest cover where the climate allows trees (0 = none, 1 = closed canopy)",min:0,max:1,step:.05},treeHeight:{domain:"planet",group:"Trees",label:"Tree height",type:"number",default:22,description:"Mean tree height, metres (see unitScale)",min:4,max:60,step:1},treeDistance:{domain:"planet",group:"Trees",label:"Draw distance",type:"number",default:4e3,description:"How far trees are drawn, metres",min:500,max:12e3,step:250},treeWind:{domain:"planet",group:"Trees",label:"Wind",type:"number",default:1,description:"Sway in the wind — Sway of the crowns and leaves",min:0,max:3,step:.1},colTreeLeaf:{domain:"planet",group:"Trees",label:"Broadleaf",type:"color",default:[.33,.47,.17],description:"Broadleaf foliage"},colTreeTropical:{domain:"planet",group:"Trees",label:"Tropical",type:"color",default:[.25,.45,.13],description:"Tropical hardwood foliage"},colTreeConifer:{domain:"planet",group:"Trees",label:"Conifer",type:"color",default:[.19,.32,.16],description:"Conifer needles"},colTreePalm:{domain:"planet",group:"Trees",label:"Palm",type:"color",default:[.44,.54,.21],description:"Palm fronds"},colTreeBark:{domain:"planet",group:"Trees",label:"Bark",type:"color",default:[.42,.35,.28],description:"Bark"},unitScale:{domain:"planet",group:"Planet",label:"World scale",type:"number",default:100,description:"Metres per world unit: sizes the trees and the surface walk",min:10,max:1e3,step:10},waterEnabled:{domain:"planet",group:"Ocean",label:"Ocean",type:"boolean",default:!0,description:"Render the ocean."},waterOpacity:{domain:"planet",group:"Water",label:"waterOpacity",type:"number",default:.78,description:"Export-only (glTF ocean shell)"},waterClarity:{domain:"planet",group:"Ocean",label:"Clarity",type:"number",default:.07,description:"Clarity depth, fraction of heightScale — How deep light reaches before the water takes the shallow tint (fraction of the terrain relief)",min:.005,max:.4,step:.005},waveSize:{domain:"planet",group:"Waves",label:"Wave size",type:"number",default:6,description:"Longest wavelength, world units",min:.5,max:40,step:.5},waveHeight:{domain:"planet",group:"Waves",label:"Wave height",type:"number",default:.8,description:"Wave steepness / roughness — Steepness: calm mirror to rough sea",min:0,max:2,step:.05},waveSpeed:{domain:"planet",group:"Waves",label:"Wave speed",type:"number",default:1,description:"Wave animation speed.",min:0,max:3,step:.05},waterSpec:{domain:"planet",group:"Ocean",label:"Sun glint",type:"number",default:1,description:"Sun glint strength",min:0,max:2,step:.05},foamWidth:{domain:"planet",group:"Foam",label:"Shore width",type:"number",default:.25,description:"Width of the swash line, surf zone and wet sand along the coasts",min:0,max:1,step:.01},foamAmount:{domain:"planet",group:"Foam",label:"Amount",type:"number",default:1,description:"Overall foam strength (shore + whitecaps).",min:0,max:2,step:.05},whitecaps:{domain:"planet",group:"Foam",label:"Whitecaps",type:"number",default:.3,description:"Breaking crests in windy open water",min:0,max:1,step:.05},riverWidth:{domain:"planet",group:"Rivers",label:"River width",type:"number",default:1,description:"Width of the rivers of a simulated terrain (1 = to the simulation's scale, 0 = no rivers)",min:0,max:2,step:.05},waterEmissive:{domain:"planet",group:"Ocean",label:"Molten",type:"number",default:0,description:"1 = molten (lava seas) — Self-lit liquid (lava seas); foam becomes cooled crust",min:0,max:1,step:.05},cloudsEnabled:{domain:"planet",group:"Clouds",label:"Clouds",type:"boolean",default:!0,description:"Render the volumetric cloud layer (and its shadows)."},cloudModel:{domain:"planet",group:"Clouds",label:"Model",type:"string",default:"classic",description:"Cloud renderer: 'classic' or 'v2' (billowy weather-map cumulus)"},cloudCoverage:{domain:"planet",group:"Clouds",label:"Coverage",type:"number",default:.45,description:"Fraction of the sky covered by clouds.",min:0,max:1,step:.02},cloudSoftness:{domain:"planet",group:"Clouds",label:"Softness",type:"number",default:.18,description:"Width of the coverage falloff (wispy edges) — How gradually systems thin out into broken fields",min:.01,max:.5,step:.01},cloudDensity:{domain:"planet",group:"Clouds",label:"Density",type:"number",default:.8,description:"Optical thickness",min:.1,max:2,step:.05},cloudScale:{domain:"planet",group:"Shape & motion",label:"System scale",type:"number",default:3.2,description:"Weather-system frequency — Frequency of weather systems",min:1,max:10,step:.1},cloudDetail:{domain:"planet",group:"Shape & motion",label:"Erosion",type:"number",default:.7,description:"Erosion strength — Wispy bottoms / billowy tops",min:0,max:1,step:.05},cloudDetailScale:{domain:"planet",group:"Shape & motion",label:"Billow size",type:"number",default:1,description:"Size of the billows",min:.3,max:3,step:.05},cloudAltitude:{domain:"planet",group:"Shape & motion",label:"Altitude",type:"number",default:.004,description:"Cloud base above sea level, fraction of radius",min:0,max:.03,step:.001},cloudThickness:{domain:"planet",group:"Shape & motion",label:"Thickness",type:"number",default:.009,description:"Shell thickness, fraction of radius — Depth of the cloud layer (fraction of radius)",min:.002,max:.03,step:.001},cloudSpeed:{domain:"planet",group:"Shape & motion",label:"Speed",type:"number",default:.6,description:"Cloud drift / evolution speed.",min:0,max:3,step:.05},cloudShadowStrength:{domain:"planet",group:"Clouds",label:"Shadows",type:"number",default:.6,description:"Darkness of the shadows clouds cast on the ground and sea.",min:0,max:1,step:.05},cloudQuality:{domain:"planet",group:"Quality",label:"Ray steps",type:"number",default:64,description:"Max raymarch steps — Maximum raymarch steps through the cloud layer",min:24,max:128,step:4},cloudResolution:{domain:"planet",group:"Quality",label:"Resolution",type:"number",default:.5,description:"Cloud pass resolution scale — Pixel budget of the cloud pass when the planet fills the screen — a smaller planet automatically gets full-resolution clouds",min:.25,max:1,step:.05},cloudColor:{domain:"planet",group:"Colors",label:"Cloud",type:"color",default:[1,1,1],description:"Sunlit cloud tint (sRGB)."},cloudShadow:{domain:"planet",group:"Colors",label:"Sky-lit tint",type:"color",default:[.78,.84,.95],description:"Ambient (sky-lit) tint"},cloudTowering:{domain:"planet",group:"Shape & motion",label:"Towering",type:"number",default:.55,description:"Vertical development: low flat decks .. tall towering cumulonimbus",min:0,max:1,step:.05},cloudShear:{domain:"planet",group:"Shape & motion",label:"Wind shear",type:"number",default:.25,description:"Wind shear: towers lean downwind — Upper winds carry cloud tops downstream: towers lean",min:0,max:1,step:.05},cloudSilverLining:{domain:"planet",group:"Light",label:"Silver lining",type:"number",default:1,description:"Forward-scattering glow on cloud edges toward the sun",min:0,max:2,step:.05},cloudCellSize:{domain:"planet",group:"Shape & motion",label:"Cell size",type:"number",default:1,description:"V2: size of the cumulus cells / formations (higher = larger)",min:.3,max:4,step:.05},weatherEnabled:{domain:"planet",group:"Weather",label:"Weather",type:"boolean",default:!0,description:"Render regional weather: storm systems, hurricanes, rain and lightning (needs cloudsEnabled)."},weatherSpeed:{domain:"planet",group:"Weather",label:"Weather speed",type:"number",default:1,description:"Weather clock rate: lifecycles, storm tracks, lightning — Clock of the weather systems: lifecycles, storm tracks, lightning",min:0,max:5,step:.05},stormCount:{domain:"planet",group:"Storm systems",label:"Storms & fronts",type:"number",default:2,description:"Procedural thunderstorm clusters / rain fronts alive at once",min:0,max:6,step:1},hurricaneCount:{domain:"planet",group:"Storm systems",label:"Hurricanes",type:"number",default:1,description:"Procedural tropical cyclones alive at once",min:0,max:3,step:1},stormSize:{domain:"planet",group:"Storm systems",label:"System size",type:"number",default:1,description:"Size multiplier of the procedural systems",min:.3,max:2.5,step:.05},stormLifetime:{domain:"planet",group:"Storm systems",label:"Lifetime",type:"number",default:120,description:"Mean lifetime of a procedural system (weather seconds)",min:20,max:600,step:5},rainAmount:{domain:"planet",group:"Rain",label:"Rain",type:"number",default:.5,description:"Precipitation: rain shafts, darker storm clouds, wet ground",min:0,max:1,step:.05},rainColor:{domain:"planet",group:"Rain",label:"Rain tint",type:"color",default:[.6,.64,.7],description:"Rain shafts / curtains tint"},lightningAmount:{domain:"planet",group:"Lightning",label:"Frequency",type:"number",default:.5,description:"Strike frequency in storms — Strike rate in thunderstorms and hurricane eyewalls",min:0,max:1,step:.05},lightningBrightness:{domain:"planet",group:"Lightning",label:"Brightness",type:"number",default:1,description:"Lightning flash brightness.",min:0,max:3,step:.05},lightningColor:{domain:"planet",group:"Lightning",label:"Flash color",type:"color",default:[.78,.84,1],description:"Lightning flash / bolt colour (sRGB)."},weatherSystems:{domain:"planet",group:"Weather",label:"weatherSystems",type:"array",default:[],description:"Pinned weather systems saved with the planet: [{ type: storm | hurricane | rain | clear, lat, lon, radius, intensity, ... }] (see docs/weather.md)."},atmoEnabled:{domain:"planet",group:"Atmosphere",label:"Atmosphere",type:"boolean",default:!0,description:"Render atmospheric scattering."},atmoColor:{domain:"planet",group:"Atmosphere",label:"Scattering tint",type:"color",default:[.35,.6,1],description:"Rayleigh tint (blue = Earth)"},atmoStrength:{domain:"planet",group:"Atmosphere",label:"Density",type:"number",default:1,description:"Air density — Air density — 1 matches Earth's optical depth at any planet size",min:0,max:3,step:.05},atmoHeight:{domain:"planet",group:"Atmosphere",label:"Height",type:"number",default:.045,description:"Thickness, fraction of radius — Atmosphere thickness as a fraction of the radius",min:.01,max:.12,step:.005},atmoHaze:{domain:"planet",group:"Atmosphere",label:"Haze",type:"number",default:.3,description:"Aerosols / dust (Mie)",min:0,max:1,step:.05},renderResolution:{domain:"planet",group:"Rendering",label:"Resolution",type:"number",default:1,description:"PlanetViewer render scale per axis (0.25–1); 1 = native resolution"},upscaler:{domain:"planet",group:"Rendering",label:"Upscaler",type:"string",default:"bilinear",description:"PlanetViewer reconstruction: 'bilinear' or 'spatial' (clamped bicubic)"},chunkRes:{domain:"planet",group:"LOD",label:"Chunk res",type:"number",default:32,description:"Grid quads per chunk side (rebuild)",min:8,max:64,step:8,structural:!0},maxDepth:{domain:"planet",group:"LOD",label:"Max depth",type:"number",default:7,description:"Quadtree depth (rebuild): detail of the ground up close — Quadtree subdivision limit (rebuild)",min:2,max:11,step:1,structural:!0},splitFactor:{domain:"planet",group:"LOD",label:"Split factor",type:"number",default:2.4,description:"LOD split distance, in node sizes — Higher = subdivide sooner (more detail, more chunks)",min:1.2,max:4,step:.1},analyticTerrainDepth:{domain:"planet",group:"Performance / render",label:"analyticTerrainDepth",type:"boolean",default:!1,description:"Correct triangulated depth for shallow physical relief; requires fragment depth support",structural:!0},wireframe:{domain:"planet",group:"Debug",label:"Wireframe",type:"boolean",default:!1,description:"Draw the terrain LOD chunks as wireframe (debug)."}},hn="0.7.0";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=$("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt=$("Hash",[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut=$("Languages",[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gn=$("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fn=$("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct=$("MonitorPlay",[["path",{d:"M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z",key:"1pctta"}],["path",{d:"M12 17v4",key:"1riwvh"}],["path",{d:"M8 21h8",key:"1ev6f3"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",key:"x3v2xh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=$("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);function Oe(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var U=Oe();function bn(n){U=n}var Z={exec:()=>null};function T(n,e=""){let t=typeof n=="string"?n:n.source;const r={replace:(a,i)=>{let o=typeof i=="string"?i:i.source;return o=o.replace(A.caret,"$1"),t=t.replace(a,o),r},getRegex:()=>new RegExp(t,e)};return r}var A={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:n=>new RegExp(`^( {0,3}${n})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:n=>new RegExp(`^ {0,${Math.min(3,n-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:n=>new RegExp(`^ {0,${Math.min(3,n-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:n=>new RegExp(`^ {0,${Math.min(3,n-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:n=>new RegExp(`^ {0,${Math.min(3,n-1)}}#`),htmlBeginRegex:n=>new RegExp(`^ {0,${Math.min(3,n-1)}}<(?:[a-z].*>|!--)`,"i")},mt=/^(?:[ \t]*(?:\n|$))+/,ht=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,gt=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,Y=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,ft=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Ge=/(?:[*+-]|\d{1,9}[.)])/,yn=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,vn=T(yn).replace(/bull/g,Ge).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),bt=T(yn).replace(/bull/g,Ge).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Ne=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,yt=/^[^\n]+/,_e=/(?!\s*\])(?:\\.|[^\[\]\\])+/,vt=T(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",_e).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),wt=T(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,Ge).getRegex(),me="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Me=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,xt=T("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Me).replace("tag",me).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),wn=T(Ne).replace("hr",Y).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",me).getRegex(),kt=T(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",wn).getRegex(),Ie={blockquote:kt,code:ht,def:vt,fences:gt,heading:ft,hr:Y,html:xt,lheading:vn,list:wt,newline:mt,paragraph:wn,table:Z,text:yt},Qe=T("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Y).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",me).getRegex(),St={...Ie,lheading:bt,table:Qe,paragraph:T(Ne).replace("hr",Y).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",Qe).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",me).getRegex()},Pt={...Ie,html:T(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",Me).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Z,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:T(Ne).replace("hr",Y).replace("heading",` *#{1,6} *[^
]`).replace("lheading",vn).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Rt=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,jt=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,xn=/^( {2,}|\\)\n(?!\s*$)/,Tt=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,he=/[\p{P}\p{S}]/u,$e=/[\s\p{P}\p{S}]/u,kn=/[^\s\p{P}\p{S}]/u,Lt=T(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,$e).getRegex(),Sn=/(?!~)[\p{P}\p{S}]/u,Et=/(?!~)[\s\p{P}\p{S}]/u,Ct=/(?:[^\s\p{P}\p{S}]|~)/u,At=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,Pn=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,qt=T(Pn,"u").replace(/punct/g,he).getRegex(),Dt=T(Pn,"u").replace(/punct/g,Sn).getRegex(),Rn="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",zt=T(Rn,"gu").replace(/notPunctSpace/g,kn).replace(/punctSpace/g,$e).replace(/punct/g,he).getRegex(),Bt=T(Rn,"gu").replace(/notPunctSpace/g,Ct).replace(/punctSpace/g,Et).replace(/punct/g,Sn).getRegex(),Ot=T("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,kn).replace(/punctSpace/g,$e).replace(/punct/g,he).getRegex(),Gt=T(/\\(punct)/,"gu").replace(/punct/g,he).getRegex(),Nt=T(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),_t=T(Me).replace("(?:-->|$)","-->").getRegex(),Mt=T("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",_t).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),de=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,It=T(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",de).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),jn=T(/^!?\[(label)\]\[(ref)\]/).replace("label",de).replace("ref",_e).getRegex(),Tn=T(/^!?\[(ref)\](?:\[\])?/).replace("ref",_e).getRegex(),$t=T("reflink|nolink(?!\\()","g").replace("reflink",jn).replace("nolink",Tn).getRegex(),Ue={_backpedal:Z,anyPunctuation:Gt,autolink:Nt,blockSkip:At,br:xn,code:jt,del:Z,emStrongLDelim:qt,emStrongRDelimAst:zt,emStrongRDelimUnd:Ot,escape:Rt,link:It,nolink:Tn,punctuation:Lt,reflink:jn,reflinkSearch:$t,tag:Mt,text:Tt,url:Z},Ut={...Ue,link:T(/^!?\[(label)\]\((.*?)\)/).replace("label",de).getRegex(),reflink:T(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",de).getRegex()},Pe={...Ue,emStrongRDelimAst:Bt,emStrongLDelim:Dt,url:T(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},Ht={...Pe,br:T(xn).replace("{2,}","*").getRegex(),text:T(Pe.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},ne={normal:Ie,gfm:St,pedantic:Pt},V={normal:Ue,gfm:Pe,breaks:Ht,pedantic:Ut},Ft={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Ye=n=>Ft[n];function z(n,e){if(e){if(A.escapeTest.test(n))return n.replace(A.escapeReplace,Ye)}else if(A.escapeTestNoEncode.test(n))return n.replace(A.escapeReplaceNoEncode,Ye);return n}function Xe(n){try{n=encodeURI(n).replace(A.percentDecode,"%")}catch{return null}return n}function en(n,e){const t=n.replace(A.findPipe,(i,o,l)=>{let c=!1,d=o;for(;--d>=0&&l[d]==="\\";)c=!c;return c?"|":" |"}),r=t.split(A.splitPipe);let a=0;if(r[0].trim()||r.shift(),r.length>0&&!r.at(-1)?.trim()&&r.pop(),e)if(r.length>e)r.splice(e);else for(;r.length<e;)r.push("");for(;a<r.length;a++)r[a]=r[a].trim().replace(A.slashPipe,"|");return r}function K(n,e,t){const r=n.length;if(r===0)return"";let a=0;for(;a<r&&n.charAt(r-a-1)===e;)a++;return n.slice(0,r-a)}function Wt(n,e){if(n.indexOf(e[1])===-1)return-1;let t=0;for(let r=0;r<n.length;r++)if(n[r]==="\\")r++;else if(n[r]===e[0])t++;else if(n[r]===e[1]&&(t--,t<0))return r;return t>0?-2:-1}function nn(n,e,t,r,a){const i=e.href,o=e.title||null,l=n[1].replace(a.other.outputLinkReplace,"$1");r.state.inLink=!0;const c={type:n[0].charAt(0)==="!"?"image":"link",raw:t,href:i,title:o,text:l,tokens:r.inlineTokens(l)};return r.state.inLink=!1,c}function Vt(n,e,t){const r=n.match(t.other.indentCodeCompensation);if(r===null)return e;const a=r[1];return e.split(`
`).map(i=>{const o=i.match(t.other.beginningSpace);if(o===null)return i;const[l]=o;return l.length>=a.length?i.slice(a.length):i}).join(`
`)}var ue=class{options;rules;lexer;constructor(n){this.options=n||U}space(n){const e=this.rules.block.newline.exec(n);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(n){const e=this.rules.block.code.exec(n);if(e){const t=e[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:e[0],codeBlockStyle:"indented",text:this.options.pedantic?t:K(t,`
`)}}}fences(n){const e=this.rules.block.fences.exec(n);if(e){const t=e[0],r=Vt(t,e[3]||"",this.rules);return{type:"code",raw:t,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:r}}}heading(n){const e=this.rules.block.heading.exec(n);if(e){let t=e[2].trim();if(this.rules.other.endingHash.test(t)){const r=K(t,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceChar.test(r))&&(t=r.trim())}return{type:"heading",raw:e[0],depth:e[1].length,text:t,tokens:this.lexer.inline(t)}}}hr(n){const e=this.rules.block.hr.exec(n);if(e)return{type:"hr",raw:K(e[0],`
`)}}blockquote(n){const e=this.rules.block.blockquote.exec(n);if(e){let t=K(e[0],`
`).split(`
`),r="",a="";const i=[];for(;t.length>0;){let o=!1;const l=[];let c;for(c=0;c<t.length;c++)if(this.rules.other.blockquoteStart.test(t[c]))l.push(t[c]),o=!0;else if(!o)l.push(t[c]);else break;t=t.slice(c);const d=l.join(`
`),p=d.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${d}`:d,a=a?`${a}
${p}`:p;const v=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(p,i,!0),this.lexer.state.top=v,t.length===0)break;const f=i.at(-1);if(f?.type==="code")break;if(f?.type==="blockquote"){const y=f,b=y.raw+`
`+t.join(`
`),g=this.blockquote(b);i[i.length-1]=g,r=r.substring(0,r.length-y.raw.length)+g.raw,a=a.substring(0,a.length-y.text.length)+g.text;break}else if(f?.type==="list"){const y=f,b=y.raw+`
`+t.join(`
`),g=this.list(b);i[i.length-1]=g,r=r.substring(0,r.length-f.raw.length)+g.raw,a=a.substring(0,a.length-y.raw.length)+g.raw,t=b.substring(i.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:r,tokens:i,text:a}}}list(n){let e=this.rules.block.list.exec(n);if(e){let t=e[1].trim();const r=t.length>1,a={type:"list",raw:"",ordered:r,start:r?+t.slice(0,-1):"",loose:!1,items:[]};t=r?`\\d{1,9}\\${t.slice(-1)}`:`\\${t}`,this.options.pedantic&&(t=r?t:"[*+-]");const i=this.rules.other.listItemRegex(t);let o=!1;for(;n;){let c=!1,d="",p="";if(!(e=i.exec(n))||this.rules.block.hr.test(n))break;d=e[0],n=n.substring(d.length);let v=e[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,R=>" ".repeat(3*R.length)),f=n.split(`
`,1)[0],y=!v.trim(),b=0;if(this.options.pedantic?(b=2,p=v.trimStart()):y?b=e[1].length+1:(b=e[2].search(this.rules.other.nonSpaceChar),b=b>4?1:b,p=v.slice(b),b+=e[1].length),y&&this.rules.other.blankLine.test(f)&&(d+=f+`
`,n=n.substring(f.length+1),c=!0),!c){const R=this.rules.other.nextBulletRegex(b),k=this.rules.other.hrRegex(b),E=this.rules.other.fencesBeginRegex(b),C=this.rules.other.headingBeginRegex(b),x=this.rules.other.htmlBeginRegex(b);for(;n;){const P=n.split(`
`,1)[0];let m;if(f=P,this.options.pedantic?(f=f.replace(this.rules.other.listReplaceNesting,"  "),m=f):m=f.replace(this.rules.other.tabCharGlobal,"    "),E.test(f)||C.test(f)||x.test(f)||R.test(f)||k.test(f))break;if(m.search(this.rules.other.nonSpaceChar)>=b||!f.trim())p+=`
`+m.slice(b);else{if(y||v.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||E.test(v)||C.test(v)||k.test(v))break;p+=`
`+f}!y&&!f.trim()&&(y=!0),d+=P+`
`,n=n.substring(P.length+1),v=m.slice(b)}}a.loose||(o?a.loose=!0:this.rules.other.doubleBlankLine.test(d)&&(o=!0));let g=null,S;this.options.gfm&&(g=this.rules.other.listIsTask.exec(p),g&&(S=g[0]!=="[ ] ",p=p.replace(this.rules.other.listReplaceTask,""))),a.items.push({type:"list_item",raw:d,task:!!g,checked:S,loose:!1,text:p,tokens:[]}),a.raw+=d}const l=a.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;a.raw=a.raw.trimEnd();for(let c=0;c<a.items.length;c++)if(this.lexer.state.top=!1,a.items[c].tokens=this.lexer.blockTokens(a.items[c].text,[]),!a.loose){const d=a.items[c].tokens.filter(v=>v.type==="space"),p=d.length>0&&d.some(v=>this.rules.other.anyLine.test(v.raw));a.loose=p}if(a.loose)for(let c=0;c<a.items.length;c++)a.items[c].loose=!0;return a}}html(n){const e=this.rules.block.html.exec(n);if(e)return{type:"html",block:!0,raw:e[0],pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:e[0]}}def(n){const e=this.rules.block.def.exec(n);if(e){const t=e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),r=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",a=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:t,raw:e[0],href:r,title:a}}}table(n){const e=this.rules.block.table.exec(n);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;const t=en(e[1]),r=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),a=e[3]?.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],i={type:"table",raw:e[0],header:[],align:[],rows:[]};if(t.length===r.length){for(const o of r)this.rules.other.tableAlignRight.test(o)?i.align.push("right"):this.rules.other.tableAlignCenter.test(o)?i.align.push("center"):this.rules.other.tableAlignLeft.test(o)?i.align.push("left"):i.align.push(null);for(let o=0;o<t.length;o++)i.header.push({text:t[o],tokens:this.lexer.inline(t[o]),header:!0,align:i.align[o]});for(const o of a)i.rows.push(en(o,i.header.length).map((l,c)=>({text:l,tokens:this.lexer.inline(l),header:!1,align:i.align[c]})));return i}}lheading(n){const e=this.rules.block.lheading.exec(n);if(e)return{type:"heading",raw:e[0],depth:e[2].charAt(0)==="="?1:2,text:e[1],tokens:this.lexer.inline(e[1])}}paragraph(n){const e=this.rules.block.paragraph.exec(n);if(e){const t=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:t,tokens:this.lexer.inline(t)}}}text(n){const e=this.rules.block.text.exec(n);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(n){const e=this.rules.inline.escape.exec(n);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(n){const e=this.rules.inline.tag.exec(n);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(n){const e=this.rules.inline.link.exec(n);if(e){const t=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(t)){if(!this.rules.other.endAngleBracket.test(t))return;const i=K(t.slice(0,-1),"\\");if((t.length-i.length)%2===0)return}else{const i=Wt(e[2],"()");if(i===-2)return;if(i>-1){const l=(e[0].indexOf("!")===0?5:4)+e[1].length+i;e[2]=e[2].substring(0,i),e[0]=e[0].substring(0,l).trim(),e[3]=""}}let r=e[2],a="";if(this.options.pedantic){const i=this.rules.other.pedanticHrefTitle.exec(r);i&&(r=i[1],a=i[3])}else a=e[3]?e[3].slice(1,-1):"";return r=r.trim(),this.rules.other.startAngleBracket.test(r)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(t)?r=r.slice(1):r=r.slice(1,-1)),nn(e,{href:r&&r.replace(this.rules.inline.anyPunctuation,"$1"),title:a&&a.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(n,e){let t;if((t=this.rules.inline.reflink.exec(n))||(t=this.rules.inline.nolink.exec(n))){const r=(t[2]||t[1]).replace(this.rules.other.multipleSpaceGlobal," "),a=e[r.toLowerCase()];if(!a){const i=t[0].charAt(0);return{type:"text",raw:i,text:i}}return nn(t,a,t[0],this.lexer,this.rules)}}emStrong(n,e,t=""){let r=this.rules.inline.emStrongLDelim.exec(n);if(!r||r[3]&&t.match(this.rules.other.unicodeAlphaNumeric))return;if(!(r[1]||r[2]||"")||!t||this.rules.inline.punctuation.exec(t)){const i=[...r[0]].length-1;let o,l,c=i,d=0;const p=r[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(p.lastIndex=0,e=e.slice(-1*n.length+i);(r=p.exec(e))!=null;){if(o=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!o)continue;if(l=[...o].length,r[3]||r[4]){c+=l;continue}else if((r[5]||r[6])&&i%3&&!((i+l)%3)){d+=l;continue}if(c-=l,c>0)continue;l=Math.min(l,l+c+d);const v=[...r[0]][0].length,f=n.slice(0,i+r.index+v+l);if(Math.min(i,l)%2){const b=f.slice(1,-1);return{type:"em",raw:f,text:b,tokens:this.lexer.inlineTokens(b)}}const y=f.slice(2,-2);return{type:"strong",raw:f,text:y,tokens:this.lexer.inlineTokens(y)}}}}codespan(n){const e=this.rules.inline.code.exec(n);if(e){let t=e[2].replace(this.rules.other.newLineCharGlobal," ");const r=this.rules.other.nonSpaceChar.test(t),a=this.rules.other.startingSpaceChar.test(t)&&this.rules.other.endingSpaceChar.test(t);return r&&a&&(t=t.substring(1,t.length-1)),{type:"codespan",raw:e[0],text:t}}}br(n){const e=this.rules.inline.br.exec(n);if(e)return{type:"br",raw:e[0]}}del(n){const e=this.rules.inline.del.exec(n);if(e)return{type:"del",raw:e[0],text:e[2],tokens:this.lexer.inlineTokens(e[2])}}autolink(n){const e=this.rules.inline.autolink.exec(n);if(e){let t,r;return e[2]==="@"?(t=e[1],r="mailto:"+t):(t=e[1],r=t),{type:"link",raw:e[0],text:t,href:r,tokens:[{type:"text",raw:t,text:t}]}}}url(n){let e;if(e=this.rules.inline.url.exec(n)){let t,r;if(e[2]==="@")t=e[0],r="mailto:"+t;else{let a;do a=e[0],e[0]=this.rules.inline._backpedal.exec(e[0])?.[0]??"";while(a!==e[0]);t=e[0],e[1]==="www."?r="http://"+e[0]:r=e[0]}return{type:"link",raw:e[0],text:t,href:r,tokens:[{type:"text",raw:t,text:t}]}}}inlineText(n){const e=this.rules.inline.text.exec(n);if(e){const t=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:e[0],escaped:t}}}},G=class Re{tokens;options;state;tokenizer;inlineQueue;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||U,this.options.tokenizer=this.options.tokenizer||new ue,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};const t={other:A,block:ne.normal,inline:V.normal};this.options.pedantic?(t.block=ne.pedantic,t.inline=V.pedantic):this.options.gfm&&(t.block=ne.gfm,this.options.breaks?t.inline=V.breaks:t.inline=V.gfm),this.tokenizer.rules=t}static get rules(){return{block:ne,inline:V}}static lex(e,t){return new Re(t).lex(e)}static lexInline(e,t){return new Re(t).inlineTokens(e)}lex(e){e=e.replace(A.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let t=0;t<this.inlineQueue.length;t++){const r=this.inlineQueue[t];this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],r=!1){for(this.options.pedantic&&(e=e.replace(A.tabCharGlobal,"    ").replace(A.spaceLine,""));e;){let a;if(this.options.extensions?.block?.some(o=>(a=o.call({lexer:this},e,t))?(e=e.substring(a.raw.length),t.push(a),!0):!1))continue;if(a=this.tokenizer.space(e)){e=e.substring(a.raw.length);const o=t.at(-1);a.raw.length===1&&o!==void 0?o.raw+=`
`:t.push(a);continue}if(a=this.tokenizer.code(e)){e=e.substring(a.raw.length);const o=t.at(-1);o?.type==="paragraph"||o?.type==="text"?(o.raw+=`
`+a.raw,o.text+=`
`+a.text,this.inlineQueue.at(-1).src=o.text):t.push(a);continue}if(a=this.tokenizer.fences(e)){e=e.substring(a.raw.length),t.push(a);continue}if(a=this.tokenizer.heading(e)){e=e.substring(a.raw.length),t.push(a);continue}if(a=this.tokenizer.hr(e)){e=e.substring(a.raw.length),t.push(a);continue}if(a=this.tokenizer.blockquote(e)){e=e.substring(a.raw.length),t.push(a);continue}if(a=this.tokenizer.list(e)){e=e.substring(a.raw.length),t.push(a);continue}if(a=this.tokenizer.html(e)){e=e.substring(a.raw.length),t.push(a);continue}if(a=this.tokenizer.def(e)){e=e.substring(a.raw.length);const o=t.at(-1);o?.type==="paragraph"||o?.type==="text"?(o.raw+=`
`+a.raw,o.text+=`
`+a.raw,this.inlineQueue.at(-1).src=o.text):this.tokens.links[a.tag]||(this.tokens.links[a.tag]={href:a.href,title:a.title});continue}if(a=this.tokenizer.table(e)){e=e.substring(a.raw.length),t.push(a);continue}if(a=this.tokenizer.lheading(e)){e=e.substring(a.raw.length),t.push(a);continue}let i=e;if(this.options.extensions?.startBlock){let o=1/0;const l=e.slice(1);let c;this.options.extensions.startBlock.forEach(d=>{c=d.call({lexer:this},l),typeof c=="number"&&c>=0&&(o=Math.min(o,c))}),o<1/0&&o>=0&&(i=e.substring(0,o+1))}if(this.state.top&&(a=this.tokenizer.paragraph(i))){const o=t.at(-1);r&&o?.type==="paragraph"?(o.raw+=`
`+a.raw,o.text+=`
`+a.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=o.text):t.push(a),r=i.length!==e.length,e=e.substring(a.raw.length);continue}if(a=this.tokenizer.text(e)){e=e.substring(a.raw.length);const o=t.at(-1);o?.type==="text"?(o.raw+=`
`+a.raw,o.text+=`
`+a.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=o.text):t.push(a);continue}if(e){const o="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(o);break}else throw new Error(o)}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}inlineTokens(e,t=[]){let r=e,a=null;if(this.tokens.links){const l=Object.keys(this.tokens.links);if(l.length>0)for(;(a=this.tokenizer.rules.inline.reflinkSearch.exec(r))!=null;)l.includes(a[0].slice(a[0].lastIndexOf("[")+1,-1))&&(r=r.slice(0,a.index)+"["+"a".repeat(a[0].length-2)+"]"+r.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(a=this.tokenizer.rules.inline.anyPunctuation.exec(r))!=null;)r=r.slice(0,a.index)+"++"+r.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(a=this.tokenizer.rules.inline.blockSkip.exec(r))!=null;)r=r.slice(0,a.index)+"["+"a".repeat(a[0].length-2)+"]"+r.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let i=!1,o="";for(;e;){i||(o=""),i=!1;let l;if(this.options.extensions?.inline?.some(d=>(l=d.call({lexer:this},e,t))?(e=e.substring(l.raw.length),t.push(l),!0):!1))continue;if(l=this.tokenizer.escape(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.tag(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.link(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(l.raw.length);const d=t.at(-1);l.type==="text"&&d?.type==="text"?(d.raw+=l.raw,d.text+=l.text):t.push(l);continue}if(l=this.tokenizer.emStrong(e,r,o)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.codespan(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.br(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.del(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.autolink(e)){e=e.substring(l.raw.length),t.push(l);continue}if(!this.state.inLink&&(l=this.tokenizer.url(e))){e=e.substring(l.raw.length),t.push(l);continue}let c=e;if(this.options.extensions?.startInline){let d=1/0;const p=e.slice(1);let v;this.options.extensions.startInline.forEach(f=>{v=f.call({lexer:this},p),typeof v=="number"&&v>=0&&(d=Math.min(d,v))}),d<1/0&&d>=0&&(c=e.substring(0,d+1))}if(l=this.tokenizer.inlineText(c)){e=e.substring(l.raw.length),l.raw.slice(-1)!=="_"&&(o=l.raw.slice(-1)),i=!0;const d=t.at(-1);d?.type==="text"?(d.raw+=l.raw,d.text+=l.text):t.push(l);continue}if(e){const d="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(d);break}else throw new Error(d)}}return t}},ce=class{options;parser;constructor(n){this.options=n||U}space(n){return""}code({text:n,lang:e,escaped:t}){const r=(e||"").match(A.notSpaceStart)?.[0],a=n.replace(A.endingNewline,"")+`
`;return r?'<pre><code class="language-'+z(r)+'">'+(t?a:z(a,!0))+`</code></pre>
`:"<pre><code>"+(t?a:z(a,!0))+`</code></pre>
`}blockquote({tokens:n}){return`<blockquote>
${this.parser.parse(n)}</blockquote>
`}html({text:n}){return n}heading({tokens:n,depth:e}){return`<h${e}>${this.parser.parseInline(n)}</h${e}>
`}hr(n){return`<hr>
`}list(n){const e=n.ordered,t=n.start;let r="";for(let o=0;o<n.items.length;o++){const l=n.items[o];r+=this.listitem(l)}const a=e?"ol":"ul",i=e&&t!==1?' start="'+t+'"':"";return"<"+a+i+`>
`+r+"</"+a+`>
`}listitem(n){let e="";if(n.task){const t=this.checkbox({checked:!!n.checked});n.loose?n.tokens[0]?.type==="paragraph"?(n.tokens[0].text=t+" "+n.tokens[0].text,n.tokens[0].tokens&&n.tokens[0].tokens.length>0&&n.tokens[0].tokens[0].type==="text"&&(n.tokens[0].tokens[0].text=t+" "+z(n.tokens[0].tokens[0].text),n.tokens[0].tokens[0].escaped=!0)):n.tokens.unshift({type:"text",raw:t+" ",text:t+" ",escaped:!0}):e+=t+" "}return e+=this.parser.parse(n.tokens,!!n.loose),`<li>${e}</li>
`}checkbox({checked:n}){return"<input "+(n?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:n}){return`<p>${this.parser.parseInline(n)}</p>
`}table(n){let e="",t="";for(let a=0;a<n.header.length;a++)t+=this.tablecell(n.header[a]);e+=this.tablerow({text:t});let r="";for(let a=0;a<n.rows.length;a++){const i=n.rows[a];t="";for(let o=0;o<i.length;o++)t+=this.tablecell(i[o]);r+=this.tablerow({text:t})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+r+`</table>
`}tablerow({text:n}){return`<tr>
${n}</tr>
`}tablecell(n){const e=this.parser.parseInline(n.tokens),t=n.header?"th":"td";return(n.align?`<${t} align="${n.align}">`:`<${t}>`)+e+`</${t}>
`}strong({tokens:n}){return`<strong>${this.parser.parseInline(n)}</strong>`}em({tokens:n}){return`<em>${this.parser.parseInline(n)}</em>`}codespan({text:n}){return`<code>${z(n,!0)}</code>`}br(n){return"<br>"}del({tokens:n}){return`<del>${this.parser.parseInline(n)}</del>`}link({href:n,title:e,tokens:t}){const r=this.parser.parseInline(t),a=Xe(n);if(a===null)return r;n=a;let i='<a href="'+n+'"';return e&&(i+=' title="'+z(e)+'"'),i+=">"+r+"</a>",i}image({href:n,title:e,text:t,tokens:r}){r&&(t=this.parser.parseInline(r,this.parser.textRenderer));const a=Xe(n);if(a===null)return z(t);n=a;let i=`<img src="${n}" alt="${t}"`;return e&&(i+=` title="${z(e)}"`),i+=">",i}text(n){return"tokens"in n&&n.tokens?this.parser.parseInline(n.tokens):"escaped"in n&&n.escaped?n.text:z(n.text)}},He=class{strong({text:n}){return n}em({text:n}){return n}codespan({text:n}){return n}del({text:n}){return n}html({text:n}){return n}text({text:n}){return n}link({text:n}){return""+n}image({text:n}){return""+n}br(){return""}},N=class je{options;renderer;textRenderer;constructor(e){this.options=e||U,this.options.renderer=this.options.renderer||new ce,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new He}static parse(e,t){return new je(t).parse(e)}static parseInline(e,t){return new je(t).parseInline(e)}parse(e,t=!0){let r="";for(let a=0;a<e.length;a++){const i=e[a];if(this.options.extensions?.renderers?.[i.type]){const l=i,c=this.options.extensions.renderers[l.type].call({parser:this},l);if(c!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(l.type)){r+=c||"";continue}}const o=i;switch(o.type){case"space":{r+=this.renderer.space(o);continue}case"hr":{r+=this.renderer.hr(o);continue}case"heading":{r+=this.renderer.heading(o);continue}case"code":{r+=this.renderer.code(o);continue}case"table":{r+=this.renderer.table(o);continue}case"blockquote":{r+=this.renderer.blockquote(o);continue}case"list":{r+=this.renderer.list(o);continue}case"html":{r+=this.renderer.html(o);continue}case"paragraph":{r+=this.renderer.paragraph(o);continue}case"text":{let l=o,c=this.renderer.text(l);for(;a+1<e.length&&e[a+1].type==="text";)l=e[++a],c+=`
`+this.renderer.text(l);t?r+=this.renderer.paragraph({type:"paragraph",raw:c,text:c,tokens:[{type:"text",raw:c,text:c,escaped:!0}]}):r+=c;continue}default:{const l='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return r}parseInline(e,t=this.renderer){let r="";for(let a=0;a<e.length;a++){const i=e[a];if(this.options.extensions?.renderers?.[i.type]){const l=this.options.extensions.renderers[i.type].call({parser:this},i);if(l!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(i.type)){r+=l||"";continue}}const o=i;switch(o.type){case"escape":{r+=t.text(o);break}case"html":{r+=t.html(o);break}case"link":{r+=t.link(o);break}case"image":{r+=t.image(o);break}case"strong":{r+=t.strong(o);break}case"em":{r+=t.em(o);break}case"codespan":{r+=t.codespan(o);break}case"br":{r+=t.br(o);break}case"del":{r+=t.del(o);break}case"text":{r+=t.text(o);break}default:{const l='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return r}},se=class{options;block;constructor(n){this.options=n||U}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(n){return n}postprocess(n){return n}processAllTokens(n){return n}provideLexer(){return this.block?G.lex:G.lexInline}provideParser(){return this.block?N.parse:N.parseInline}},Kt=class{defaults=Oe();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=N;Renderer=ce;TextRenderer=He;Lexer=G;Tokenizer=ue;Hooks=se;constructor(...n){this.use(...n)}walkTokens(n,e){let t=[];for(const r of n)switch(t=t.concat(e.call(this,r)),r.type){case"table":{const a=r;for(const i of a.header)t=t.concat(this.walkTokens(i.tokens,e));for(const i of a.rows)for(const o of i)t=t.concat(this.walkTokens(o.tokens,e));break}case"list":{const a=r;t=t.concat(this.walkTokens(a.items,e));break}default:{const a=r;this.defaults.extensions?.childTokens?.[a.type]?this.defaults.extensions.childTokens[a.type].forEach(i=>{const o=a[i].flat(1/0);t=t.concat(this.walkTokens(o,e))}):a.tokens&&(t=t.concat(this.walkTokens(a.tokens,e)))}}return t}use(...n){const e=this.defaults.extensions||{renderers:{},childTokens:{}};return n.forEach(t=>{const r={...t};if(r.async=this.defaults.async||r.async||!1,t.extensions&&(t.extensions.forEach(a=>{if(!a.name)throw new Error("extension name required");if("renderer"in a){const i=e.renderers[a.name];i?e.renderers[a.name]=function(...o){let l=a.renderer.apply(this,o);return l===!1&&(l=i.apply(this,o)),l}:e.renderers[a.name]=a.renderer}if("tokenizer"in a){if(!a.level||a.level!=="block"&&a.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");const i=e[a.level];i?i.unshift(a.tokenizer):e[a.level]=[a.tokenizer],a.start&&(a.level==="block"?e.startBlock?e.startBlock.push(a.start):e.startBlock=[a.start]:a.level==="inline"&&(e.startInline?e.startInline.push(a.start):e.startInline=[a.start]))}"childTokens"in a&&a.childTokens&&(e.childTokens[a.name]=a.childTokens)}),r.extensions=e),t.renderer){const a=this.defaults.renderer||new ce(this.defaults);for(const i in t.renderer){if(!(i in a))throw new Error(`renderer '${i}' does not exist`);if(["options","parser"].includes(i))continue;const o=i,l=t.renderer[o],c=a[o];a[o]=(...d)=>{let p=l.apply(a,d);return p===!1&&(p=c.apply(a,d)),p||""}}r.renderer=a}if(t.tokenizer){const a=this.defaults.tokenizer||new ue(this.defaults);for(const i in t.tokenizer){if(!(i in a))throw new Error(`tokenizer '${i}' does not exist`);if(["options","rules","lexer"].includes(i))continue;const o=i,l=t.tokenizer[o],c=a[o];a[o]=(...d)=>{let p=l.apply(a,d);return p===!1&&(p=c.apply(a,d)),p}}r.tokenizer=a}if(t.hooks){const a=this.defaults.hooks||new se;for(const i in t.hooks){if(!(i in a))throw new Error(`hook '${i}' does not exist`);if(["options","block"].includes(i))continue;const o=i,l=t.hooks[o],c=a[o];se.passThroughHooks.has(i)?a[o]=d=>{if(this.defaults.async)return Promise.resolve(l.call(a,d)).then(v=>c.call(a,v));const p=l.call(a,d);return c.call(a,p)}:a[o]=(...d)=>{let p=l.apply(a,d);return p===!1&&(p=c.apply(a,d)),p}}r.hooks=a}if(t.walkTokens){const a=this.defaults.walkTokens,i=t.walkTokens;r.walkTokens=function(o){let l=[];return l.push(i.call(this,o)),a&&(l=l.concat(a.call(this,o))),l}}this.defaults={...this.defaults,...r}}),this}setOptions(n){return this.defaults={...this.defaults,...n},this}lexer(n,e){return G.lex(n,e??this.defaults)}parser(n,e){return N.parse(n,e??this.defaults)}parseMarkdown(n){return(t,r)=>{const a={...r},i={...this.defaults,...a},o=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&a.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof t>"u"||t===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof t!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(t)+", string expected"));i.hooks&&(i.hooks.options=i,i.hooks.block=n);const l=i.hooks?i.hooks.provideLexer():n?G.lex:G.lexInline,c=i.hooks?i.hooks.provideParser():n?N.parse:N.parseInline;if(i.async)return Promise.resolve(i.hooks?i.hooks.preprocess(t):t).then(d=>l(d,i)).then(d=>i.hooks?i.hooks.processAllTokens(d):d).then(d=>i.walkTokens?Promise.all(this.walkTokens(d,i.walkTokens)).then(()=>d):d).then(d=>c(d,i)).then(d=>i.hooks?i.hooks.postprocess(d):d).catch(o);try{i.hooks&&(t=i.hooks.preprocess(t));let d=l(t,i);i.hooks&&(d=i.hooks.processAllTokens(d)),i.walkTokens&&this.walkTokens(d,i.walkTokens);let p=c(d,i);return i.hooks&&(p=i.hooks.postprocess(p)),p}catch(d){return o(d)}}}onError(n,e){return t=>{if(t.message+=`
Please report this to https://github.com/markedjs/marked.`,n){const r="<p>An error occurred:</p><pre>"+z(t.message+"",!0)+"</pre>";return e?Promise.resolve(r):r}if(e)return Promise.reject(t);throw t}}},I=new Kt;function L(n,e){return I.parse(n,e)}L.options=L.setOptions=function(n){return I.setOptions(n),L.defaults=I.defaults,bn(L.defaults),L};L.getDefaults=Oe;L.defaults=U;L.use=function(...n){return I.use(...n),L.defaults=I.defaults,bn(L.defaults),L};L.walkTokens=function(n,e){return I.walkTokens(n,e)};L.parseInline=I.parseInline;L.Parser=N;L.parser=N.parse;L.Renderer=ce;L.TextRenderer=He;L.Lexer=G;L.lexer=G.lex;L.Tokenizer=ue;L.Hooks=se;L.parse=L;L.options;L.setOptions;L.use;L.walkTokens;L.parseInline;N.parse;G.lex;const Jt="await|async|break|case|catch|class|const|continue|default|delete|do|else|export|extends|finally|for|from|function|if|import|in|instanceof|let|new|of|return|static|super|switch|this|throw|try|typeof|var|void|while|yield|as|interface|type|implements",Zt="true|false|null|undefined|NaN|Infinity",Qt="void|bool|int|uint|float|vec2|vec3|vec4|ivec2|ivec3|ivec4|mat2|mat3|mat4|sampler2D|samplerCube|sampler3D",Yt="uniform|varying|attribute|in|out|inout|const|return|if|else|for|while|break|continue|discard|precision|highp|mediump|lowp|struct",H=[["comment",/\/\/[^\n]*/y],["comment",/\/\*[\s\S]*?\*\//y],["string",/`(?:\\[\s\S]|[^`\\])*`/y],["string",/'(?:\\.|[^'\\\n])*'/y],["string",/"(?:\\.|[^"\\\n])*"/y],["number",/\b(?:0x[\da-fA-F]+|\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?)\b/y],["keyword",new RegExp(`\\b(?:${Jt})\\b`,"y")],["literal",new RegExp(`\\b(?:${Zt})\\b`,"y")],["type",/\b[A-Z][\w$]*\b/y],["fn",/\b[a-z_$][\w$]*(?=\s*\()/y],["property",/(?<=\.)[a-zA-Z_$][\w$]*/y]],te=[["comment",/#[^\n]*/y],["string",/'[^'\n]*'/y],["string",/"(?:\\.|[^"\\\n])*"/y],["keyword",/(?<=^|\n|&&\s*|\|\s*)[a-zA-Z][\w.-]*/y],["flag",/(?<=\s)--?[\w-]+/y]],tn=[["comment",/<!--[\s\S]*?-->/y],["tag",/<\/?[a-zA-Z][\w-]*/y],["tag",/\/?>/y],["string",/"[^"]*"/y],["property",/\b[a-zA-Z-]+(?==)/y]],Xt=[["property",/"(?:\\.|[^"\\\n])*"(?=\s*:)/y],["string",/"(?:\\.|[^"\\\n])*"/y],["number",/-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/y],["literal",/\b(?:true|false|null)\b/y]],ea=[["comment",/\/\/[^\n]*/y],["comment",/\/\*[\s\S]*?\*\//y],["number",/\b\d+(?:\.\d*)?(?:e[+-]?\d+)?\b/y],["type",new RegExp(`\\b(?:${Qt})\\b`,"y")],["keyword",new RegExp(`\\b(?:${Yt})\\b`,"y")],["fn",/\b[a-zA-Z_]\w*(?=\s*\()/y]],na={js:H,javascript:H,ts:H,typescript:H,jsx:H,mjs:H,sh:te,bash:te,shell:te,console:te,html:tn,xml:tn,json:Xt,glsl:ea};function ta(n){const e=(n||"").toLowerCase();return["js","javascript","mjs","jsx"].includes(e)?"JavaScript":["ts","typescript"].includes(e)?"TypeScript":["sh","bash","shell","console"].includes(e)?"Terminal":e==="html"?"HTML":e==="json"?"JSON":e==="glsl"?"GLSL":e?e.toUpperCase():"Text"}function Ln(n,e){const t=na[(e||"").toLowerCase()];if(!t)return[{type:null,text:n}];const r=[];let a="",i=0;for(;i<n.length;){let o=null;for(const[l,c]of t){c.lastIndex=i;const d=c.exec(n);if(d&&d[0].length){o={type:l,text:d[0]};break}}o?(a&&(r.push({type:null,text:a}),a=""),r.push(o),i+=o.text.length):(a+=n[i],i+=1)}return a&&r.push({type:null,text:a}),r}function aa({code:n,lang:e}){return h.useMemo(()=>Ln(n,e),[n,e]).map((r,a)=>r.type?s.jsx("span",{className:`hl-${r.type}`,children:r.text},a):r.text)}function sa({text:n}){O();const[e,t]=h.useState(!1),r=h.useRef(null);h.useEffect(()=>()=>clearTimeout(r.current),[]);const a=async()=>{try{await un(n),t(!0),clearTimeout(r.current),r.current=setTimeout(()=>t(!1),1600)}catch{}};return s.jsxs("button",{type:"button",className:`docs-copy${e?" copied":""}`,onClick:a,"aria-label":e?u("Copied"):u("Copy code"),children:[e?s.jsx(dn,{size:13,"aria-hidden":!0}):s.jsx(Mn,{size:13,"aria-hidden":!0}),s.jsx("span",{children:e?u("Copied"):u("Copy")})]})}function W({code:n,lang:e,tabs:t,caption:r}){const[a,i]=h.useState(0),o=t??[{label:ta(e),code:n,lang:e}],l=o[Math.min(a,o.length-1)],c=l.code.replace(/\n$/,"");return s.jsxs("figure",{className:"docs-code",children:[s.jsxs("div",{className:"docs-code-head",children:[o.length>1?s.jsxs("div",{className:"docs-code-tabs has-slider",role:"tablist",children:[s.jsx(Ae,{}),o.map((d,p)=>s.jsx("button",{type:"button",role:"tab","aria-selected":p===a,className:p===a?"active":"",onClick:()=>i(p),children:d.label},d.label))]}):s.jsx("span",{className:"docs-code-lang",children:r??l.label}),s.jsx(sa,{text:c})]}),s.jsx("pre",{children:s.jsx("code",{children:s.jsx(aa,{code:c,lang:l.lang})})})]})}const an=new Set(["kbd","sub","sup","b","strong","i","em","code","small","mark"]),be=new Map;let ye=null;function Te(n){return!n.includes("&")||typeof document>"u"?n:(ye??=document.createElement("textarea"),ye.innerHTML=n,ye.value)}function En(n=[]){return n.map(e=>e.tokens?En(e.tokens):e.type==="html"?"":Te(e.text??"")).join("")}function ra(){const n=new Map;return e=>{const t=e.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu,"").replace(/\s/g,"-"),r=n.get(t)??0;return n.set(t,r+1),r?`${t}-${r}`:t}}const ia=n=>n.filter(e=>e.type==="heading");function ge(n,e=null){const t=e?`${e.length}:${e}${n}`:n;if(be.has(t))return be.get(t);const r=L.lexer(n,{gfm:!0}),a=ia(r),i=e?ge(e).headings:null,o=i&&i.length===a.length&&i.every((p,v)=>p.depth===a[v].depth),l=ra(),c=a.map((p,v)=>{const f=En(p.tokens);return p.id=o?i[v].id:l(f),{depth:p.depth,text:f,id:p.id}}),d={tokens:r,headings:c,aligned:!e||!!o};return be.set(t,d),d}function oa({href:n,title:e,ctx:t,children:r}){const a=t.resolveHref(n);return a.internal?s.jsx("a",{href:a.href,title:e||void 0,children:r}):s.jsx("a",{href:a.href,title:e||void 0,target:"_blank",rel:"noopener noreferrer",children:r})}function D({tokens:n=[],ctx:e}){const t=[];for(let r=0;r<n.length;r++){const a=n[r],i=r;switch(a.type){case"text":t.push(a.tokens?s.jsx(D,{tokens:a.tokens,ctx:e},i):s.jsx(h.Fragment,{children:Te(a.text)},i));break;case"escape":t.push(s.jsx(h.Fragment,{children:a.text},i));break;case"strong":t.push(s.jsx("strong",{children:s.jsx(D,{tokens:a.tokens,ctx:e})},i));break;case"em":t.push(s.jsx("em",{children:s.jsx(D,{tokens:a.tokens,ctx:e})},i));break;case"del":t.push(s.jsx("del",{children:s.jsx(D,{tokens:a.tokens,ctx:e})},i));break;case"codespan":t.push(s.jsx("code",{children:a.text},i));break;case"br":t.push(s.jsx("br",{},i));break;case"link":t.push(s.jsx(oa,{href:a.href,title:a.title,ctx:e,children:s.jsx(D,{tokens:a.tokens,ctx:e})},i));break;case"image":t.push(s.jsx("img",{src:e.resolveImage(a.href),alt:a.text,title:a.title||void 0,loading:"lazy"},i));break;case"html":{const l=/^<([a-z]+)\s*>$/i.exec(a.text)?.[1].toLowerCase();if(/^<br\s*\/?>$/i.test(a.text)){t.push(s.jsx("br",{},i));break}if(l&&an.has(l)){const d=n.findIndex((p,v)=>v>r&&p.type==="html"&&new RegExp(`^</${l}\\s*>$`,"i").test(p.text));if(d>r){t.push(h.createElement(l,{key:i},s.jsx(D,{tokens:n.slice(r+1,d),ctx:e}))),r=d;break}}const c=/^<\/?([a-z]+)[^>]*>$/i.exec(a.text)?.[1].toLowerCase();an.has(c)||t.push(s.jsx(h.Fragment,{children:a.text},i));break}default:t.push(s.jsx(h.Fragment,{children:Te(a.raw??a.text??"")},i))}}return t}function la({token:n,ctx:e}){const t=`h${Math.min(n.depth,6)}`;return n.depth===1?s.jsx(t,{id:n.id,children:s.jsx(D,{tokens:n.tokens,ctx:e})}):s.jsxs(t,{id:n.id,className:"docs-heading",children:[s.jsx(D,{tokens:n.tokens,ctx:e}),s.jsx("a",{className:"docs-anchor",href:e.resolveHref(`#${n.id}`).href,"aria-label":`Link to ${n.text}`,children:s.jsx(gn,{size:14,"aria-hidden":!0})})]})}function Le({tokens:n=[],ctx:e,tight:t=!1}){return n.map((r,a)=>{switch(r.type){case"space":return null;case"heading":return s.jsx(la,{token:r,ctx:e},a);case"paragraph":return t?s.jsx(D,{tokens:r.tokens,ctx:e},a):s.jsx("p",{children:s.jsx(D,{tokens:r.tokens,ctx:e})},a);case"text":return s.jsx(D,{tokens:r.tokens??[r],ctx:e},a);case"code":return s.jsx(W,{code:r.text,lang:r.lang},a);case"blockquote":return s.jsx("blockquote",{children:s.jsx(Le,{tokens:r.tokens,ctx:e})},a);case"hr":return s.jsx("hr",{},a);case"list":{const i=r.items.map((o,l)=>s.jsxs("li",{children:[o.task&&s.jsx("input",{type:"checkbox",checked:!!o.checked,readOnly:!0,disabled:!0}),s.jsx(Le,{tokens:o.tokens,ctx:e,tight:!r.loose})]},l));return r.ordered?s.jsx("ol",{start:r.start||void 0,children:i},a):s.jsx("ul",{children:i},a)}case"table":return s.jsx("div",{className:"docs-table",children:s.jsxs("table",{children:[s.jsx("thead",{children:s.jsx("tr",{children:r.header.map((i,o)=>s.jsx("th",{style:r.align[o]?{textAlign:r.align[o]}:void 0,children:s.jsx(D,{tokens:i.tokens,ctx:e})},o))})}),s.jsx("tbody",{children:r.rows.map((i,o)=>s.jsx("tr",{children:i.map((l,c)=>s.jsx("td",{style:r.align[c]?{textAlign:r.align[c]}:void 0,children:s.jsx(D,{tokens:l.tokens,ctx:e})},c))},o))})]})},a);case"html":return/^\s*<!--[\s\S]*-->\s*$/.test(r.text)?null:s.jsx("div",{className:"docs-html",dangerouslySetInnerHTML:{__html:r.text}},a);default:return null}})}function Cn({source:n,reference:e=null,ctx:t,skipTitle:r=!1}){const{tokens:a}=ge(n,e),i=r?a.find(l=>l.type==="heading"&&l.depth===1):null,o=i?a.filter(l=>l!==i):a;return s.jsx("div",{className:"docs-markdown",children:s.jsx(Le,{tokens:o,ctx:t})})}function Fe({planet:n,onViewer:e,className:t="",label:r}){O();const a=h.useRef(null),i=h.useRef(null),o=h.useRef(n),l=h.useRef(e),[c,d]=h.useState("idle");o.current=n,l.current=e;const p=JSON.stringify(n);h.useEffect(()=>{const f=a.current;if(!f)return;let y=!1;const b=new IntersectionObserver(([g])=>{if(y=g.isIntersecting,y&&!i.current){d("loading");try{const R=new mn({container:f,planet:o.current,pixelRatio:1.5});i.current=R,l.current?.(R),R.prepare().then(()=>{i.current===R&&d("ready")}).catch(()=>{i.current===R&&d("error")})}catch{d("error")}return}const S=i.current;S&&(y?S.start():S.stop())},{threshold:.05});return b.observe(f),()=>{b.disconnect();const g=i.current;i.current=null,l.current?.(null),g?.dispose(),f.querySelector("canvas")?.remove()}},[]);const v=h.useRef(p);return h.useEffect(()=>{const f=i.current;!f||p===v.current||(v.current=p,d("loading"),f.setPlanet(o.current),l.current?.(f),f.prepare().then(()=>{i.current===f&&d("ready")}).catch(()=>{i.current===f&&d("error")}))},[p]),s.jsxs("div",{className:`docs-live ${t}`,"aria-label":r??u("Live planet preview"),role:"img",children:[s.jsx("div",{ref:a,className:"docs-live-canvas"}),c==="loading"&&s.jsxs("div",{className:"docs-live-status",children:[s.jsx(fn,{size:15,className:"docs-spin","aria-hidden":!0})," ",u("Compiling shaders…")]}),c==="error"&&s.jsx("div",{className:"docs-live-status error",children:u("This preview needs WebGL2.")}),c==="ready"&&s.jsx("button",{type:"button",className:"docs-live-reset",onClick:()=>i.current?.frame(),title:u("Reset camera"),"aria-label":u("Reset camera"),children:s.jsx(le,{size:13,"aria-hidden":!0})})]})}const da="/ProceduralPlanets/assets/arid-CDAMtXem.webp",ua="/ProceduralPlanets/assets/gas-giant-BMATfJj_.webp",ca="/ProceduralPlanets/assets/solar-system-CGAR3SN6.png",pa="/ProceduralPlanets/assets/star-j6QmNJFY.webp",ma="/ProceduralPlanets/assets/studio-KnEfYyZM.webp",ha="/ProceduralPlanets/assets/terran-DoEP8XbU.webp",ga=`# Getting started

## Requirements

- **three.js ≥ 0.160** as a peer dependency. The package uses your copy of three, so there is never a second instance.
- **WebGL2.** Every current browser supports it. \`PlanetRenderer\` throws on a WebGL1 context.
- **An ES module environment**, with a bundler (Vite, webpack, esbuild…) or an import map.
- **TypeScript (optional):** the declarations ship with the package. Add \`@types/three\` for three's own types.

\`\`\`sh
npm install procedural-planets three
\`\`\`

Without a bundler, use an import map:

\`\`\`html
<script type="importmap">
{ "imports": {
  "three": "https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js",
  "three/examples/jsm/": "https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/",
  "fflate": "https://cdn.jsdelivr.net/npm/fflate@0.8.3/esm/browser.js",
  "procedural-planets": "https://cdn.jsdelivr.net/npm/procedural-planets/dist/lib/procedural-planets.js",
  "procedural-planets/export": "https://cdn.jsdelivr.net/npm/procedural-planets/dist/lib/export.js"
} }
<\/script>
\`\`\`

## Three ways to use it

| | What you get | Cost | Use it for |
|---|---|---|---|
| **\`Planet\` + \`PlanetRenderer\`** | The full live render (LOD terrain, ocean, volumetric clouds, scattering, gas giant flow, star corona), composited into *your* frame with correct occlusion | A few GPU passes per visible planet | Hero planets, anything the camera gets close to |
| **\`PlanetViewer\`** | A ready-made canvas with a camera, orbit controls, a starfield and one planet | Same as above | A planet on a web page, previews, configurators |
| **\`bakePlanet()\`** | Plain \`THREE.Mesh\`es with baked textures and \`MeshStandardMaterial\`, lit by your lights | Baked once, then a normal draw call | Distant planets, many planets, mobile, glTF export |

The first two share the same \`Planet\` object and the same parameters. The baked
tier uses them too: bake any \`Planet\`, or pass the same options.

## Your first planet in an existing scene

\`\`\`js
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Planet, PlanetRenderer } from 'procedural-planets';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 1, 1e6);
camera.position.set(0, 1200, 6000);
const controls = new OrbitControls(camera, renderer.domElement);

// 1. create a planet. Every option except type / preset / lightSource /
//    params / starShader is a parameter (see parameters.md).
const planet = new Planet({ preset: 'terran', seed: 1234, radius: 2000 });
scene.add(planet);

// 2. one PlanetRenderer per WebGLRenderer
const planets = new PlanetRenderer(renderer);

// optional: compile the (large) shaders up front instead of on the first frame
await planets.compile(planet, camera);

renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);   // 3. your scene...
  planets.render(scene, camera);    // 4. ...then the planets on top
});
\`\`\`

That's all the integration there is: \`planets.render()\` finds every visible
\`Planet\` in the scene, culls the ones off screen, and composites the rest over
what \`renderer.render()\` drew. It depth-tests against your depth buffer and
writes the planet surfaces into it.

## Creating planets

\`\`\`js
new Planet();                                    // terran defaults
new Planet({ preset: 'mars' });                  // body type comes from the preset
new Planet({ type: 'gas', preset: 'ringed' });   // explicit type (must match the preset)
new Planet({ type: 'star', starTemperature: 3500, radius: 4000 });
new Planet({ preset: 'desert', seed: 7, seaLevel: 0.25, colSand: '#e8c896' });
new Planet({ params: savedParams });             // a whole parameter object
\`\`\`

- **Types**: \`'terrestrial'\` (the default), \`'gas'\`, \`'star'\`.
- **Presets**: see [presets.md](presets.md), or call \`listPresets()\` at runtime.
- **Seed**: any integer. The same seed and parameters always give the same planet.
- **Colours**: sRGB, as \`[r, g, b]\` in 0–1, \`'#rrggbb'\`, \`0xrrggbb\` or a \`THREE.Color\`.
- **Unknown keys and values of the wrong type** are skipped with a console warning, never silently used.

## Changing a planet

\`\`\`js
planet.set({ cloudCoverage: 0.7, atmoStrength: 1.3 });   // live, next frame
planet.set('radius', 3500);
planet.get('seaLevel');
planet.applyPreset('ice');          // switch look (and type, for a gas / star preset)
planet.randomizeSeed();
\`\`\`

Almost every parameter is a uniform, so changing one is free. The three
*structural* keys (\`octaves\`, \`chunkRes\`, \`maxDepth\`) rebuild the terrain LOD
world instead.

### Clouds V2

\`cloudModel: 'v2'\` swaps the classic cloud renderer for billowy weather-map
cumulus: cauliflower cells with domed tops, flat bases and eroded fringes,
lit with a multiple-scattering fit. The planet's weather (coverage, fronts,
storms, hurricanes, rain, lightning) still decides where the sky is cloudy;
V2 shapes the clouds themselves, and their ground shadows match them.
\`cloudCellSize\` sets the size of the cells and formations, \`cloudDetailScale\`
the billows inside them.

\`\`\`js
planet.set({ cloudModel: 'v2', cloudCoverage: 0.55, cloudCellSize: 1.5 });
\`\`\`

V2 bakes two small 3D noise volumes (about 19 MB of GPU memory, shared by
every V2 planet) on first use, and its cloud pass costs roughly 1.3 to 3 times
the classic one at the same \`cloudQuality\`.

### Erosion and Earth-like biomes

\`erosion\` cuts a drainage network into the slopes: channels that run
downhill, more and deeper on steeper ground, with smaller gullies branching
off and feeding the larger ones; the channels are darker and moister than
the worn ribs between them. It changes the shading only (normals and
albedo), appears as the camera gets closer and leaves flat ground alone, so
its cost stays small. \`erosion: 0\` turns it off.

The mountain ranges are ridged only at their broad scales (main crests and
spurs, slightly rounded) and rough at the fine ones, and follow only part of
the continents' domain warp: no crescent creases or long parallel streaks up
close. Bare rock gets creased crags.

\`biomeVariety\` adds Earth's regional biomes on top of the temperature x
moisture grid: temperate rainforest (cool, very wet), red rock desert (hot,
dry uplands), salt pans (the driest, flattest interior lowlands), wetlands
(wet, flat ground by the sea) and alpine meadows (above the tree line).
Their colours are \`bioRainforest\`, \`bioRockDesert\`, \`bioSaltFlat\`,
\`bioWetland\` and \`bioAlpine\`; the stylized presets set their own.

\`\`\`js
planet.set({ erosion: 0.7, biomeVariety: 1 });
\`\`\`

### Trees and scale

Terrestrial planets grow forests where their climate allows: broadleaf
trees in temperate regions, tropical hardwoods where it is hot and wet,
conifers in the cold and up toward the tree line, palms along warm coasts.
Trees are placed on the GPU from the terrain's own height and climate, so
they follow every terrain edit, node graph and painted height. Full trees
are drawn near the camera; farther out they become impostors (baked
pictures of the same trees from 64 directions) that thin out with distance,
and the ground under the forest takes the canopy's colour so the forest
carries on to the horizon. Impostors are drawn at their baked depth, so
neighbouring crowns intersect like volumes, and the trees cast sun shadows
(two shadow maps around the camera) on the ground and on each other. Only the tiles in view are drawn, and a still
camera costs almost nothing on the CPU.

\`\`\`js
planet.set({ treeDensity: 1, treeHeight: 25, treeDistance: 6000 });
planet.set({ treesEnabled: false });   // bare planet
\`\`\`

The trees are an [addon](addons.md): their code and models are fetched the
first time the camera nears a planet with trees (\`await planet.loadAddons()\`
loads them ahead of time).

\`unitScale\` is the size of a world unit in metres (100 by default: a
planet of radius 2000 units is 200 km in radius with 8 km of relief). It sizes the trees
(\`treeHeight\` and \`treeDistance\` are in metres), the surf and caustics in
shallow water and the surface walk, which stands at eye height (1.7 m) and
walks at 6 m/s. The foliage colours are \`colTreeLeaf\`, \`colTreeTropical\`,
\`colTreeConifer\`, \`colTreePalm\` and \`colTreeBark\`.

## Lighting

A planet is lit by one sun. Set its direction with \`lightSource\`:

\`\`\`js
earth.lightSource = sun;                           // a Planet star, a THREE light, any Object3D
earth.lightSource = new THREE.Vector3(1, 0.2, 0);  // a world-space direction toward the sun
earth.lightSource = null;                          // use the sunAzimuth / sunElevation params (planet-local)
\`\`\`

For a \`DirectionalLight\` or \`SpotLight\` the direction is target → position,
as three uses it. For any other object it is planet → object.

## Time

By default, \`PlanetRenderer\` advances every planet's clock by the real frame
time. That clock drives waves, cloud drift, gas giant flow and the star
surface. For a deterministic timeline:

\`\`\`js
const planets = new PlanetRenderer(renderer, { autoUpdate: false });
planets.render(scene, camera, { delta: 1 / 60 });   // explicit step
planet.time = 12.5;                                  // or set the clocks directly
\`\`\`

## Next steps

- [Embedding guide](embedding.md): render order, transparency, post-processing, scale, many planets, performance.
- [API reference](api.md)
- [Examples](../examples/): run \`npm run dev\` in the repository and open \`/examples/\`.
`,fa=`# Embedding guide

How live planets fit into an existing three.js renderer, and the knobs that
matter once they do.

## How it works

A \`Planet\` is an \`Object3D\` that carries no geometry of its own:
\`renderer.render()\` draws nothing for it. When you call
\`planetRenderer.render(scene, camera)\`, the renderer does the following:

1. Collects the visible \`Planet\`s under \`scene\` (a tree, a single planet or an array).
2. Frustum-culls each one against its bounding sphere, which covers the atmosphere, rings or corona.
3. Sorts the rest far to near.
4. For each planet:
   1. Builds a **proxy camera in the planet's local frame** (\`planet.matrixWorld⁻¹ · camera.matrixWorld\`). Its near and far planes are refitted around the planet, which gives the planet's depth precision independently of your camera settings.
   2. Renders the planet's own passes: HDR surface and depth, then the volumetric cloud raymarch, then the ocean, atmosphere and tone-mapping composite. The passes are **scissored** to the planet's screen rectangle.
   3. Blends the result over your target with premultiplied alpha, **depth-tested** against your depth buffer.
   4. Writes the planet's solid surface into your depth buffer.

Because each planet renders in its own local frame, you can move, rotate,
uniformly scale and parent a planet like any other object. The shaders also
keep full precision far from the world origin.

## Render order

\`\`\`js
renderer.render(scene, camera);    // 1. your opaque geometry (fills the depth buffer)
planets.render(scene, camera);     // 2. planets: hidden behind your geometry, covering what's behind them
\`\`\`

**Transparent objects** such as particles, sprites, glass or glows should be
drawn **after** the planets, so that they blend over them. One way is to put
them on another layer:

\`\`\`js
renderer.autoClear = false;
renderer.clear();
camera.layers.set(0);  renderer.render(scene, camera);   // opaque
planets.render(scene, camera);
camera.layers.set(1);  renderer.render(scene, camera);   // transparent things live on layer 1
\`\`\`

### What the depth test does and doesn't do

- **Your geometry in front of a planet hides it.** A ship passing in front of the globe works, and so does a moon behind the rings.
- **A planet hides your geometry behind it**, and its surface depth is written for anything drawn later.
- **Translucent edges** (the atmosphere rim, ring gaps, the corona) blend over your geometry behind them. They never occlude anything drawn later.
- Your objects are **not hazed** by a planet's atmosphere, and they cast no shadows on planets (and receive none). A live planet is lit by its \`lightSource\`, not by three lights. Scene fog does not apply to planets.
- With the camera **inside** a planet's atmosphere, the sky only fills pixels where your depth buffer is empty, so your nearby objects stay crisp.
- A **logarithmic depth buffer** (\`new WebGLRenderer({ logarithmicDepthBuffer: true })\`) is supported.

## Colour output and tone mapping

\`PlanetRenderer({ output })\` controls what the planets write:

| \`output\` | What is written | Use when |
|---|---|---|
| \`'auto'\` (default) | \`'display'\` for the canvas and for sRGB render targets, \`'linear'\` for linear ones | Almost always |
| \`'display'\` | Tone-mapped (ACES) sRGB, like the studio | You render to the canvas or to an sRGB target |
| \`'linear'\` | Premultiplied **linear HDR** | You render into an HDR target and tone map afterwards (EffectComposer + OutputPass) |

With \`'display'\`, your renderer's \`toneMapping\` does not apply to the planets,
because they are already tone mapped. Use the \`exposure\` parameter to balance
them against the rest of the scene.

Render targets whose \`texture.colorSpace\` is \`THREE.SRGBColorSpace\` are
encoded by the GPU when written. In \`'display'\` mode the planets write
tone-mapped *linear* values into them, the same way three's own materials do,
so the result matches a render to the canvas.

## EffectComposer

\`\`\`js
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { PlanetPass } from 'procedural-planets';

renderer.toneMapping = THREE.ACESFilmicToneMapping;
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new PlanetPass(scene, camera));  // right after the RenderPass
composer.addPass(new UnrealBloomPass(/* ... */)); // optional effects see the planets too
composer.addPass(new OutputPass());               // tone mapping + sRGB for everything
\`\`\`

\`PlanetPass\` composites onto the composer's read buffer. It keeps the depth
from the RenderPass, does not swap buffers, and defaults to \`output: 'linear'\`.
Never make it the last pass. See [\`examples/composer.html\`](../examples/composer.html).

## Rendering into your own render target

\`\`\`js
planets.render(scene, camera, { target: myRenderTarget });
\`\`\`

The target must have a depth buffer (the default for \`WebGLRenderTarget\`) that
already holds your scene's depth. Internal buffers follow the target's size.
When \`target\` is omitted, the renderer's current render target is used.

With \`output: 'auto'\`, a linear target (the default \`NoColorSpace\`, and
HalfFloat targets) receives linear HDR, ready for your own tone mapping. An
sRGB target (\`rt.texture.colorSpace = THREE.SRGBColorSpace\`) receives the
display look.

## Background: transparent or stars

\`new PlanetRenderer(renderer, { background: 'stars' })\` makes the **farthest**
planet own the frame instead. It is drawn opaque, over a procedural starfield
and sun disc, the way the studio and \`PlanetViewer\` do it. Any other planets
still composite on top. Use this when the planets *are* the scene, for example
in a menu background.

## Units, scale and precision

- **\`radius\`** (default 2000) and **\`heightScale\`** (default 80) are in the planet's local units. With scale 1 those are your world units. Atmosphere, clouds and ocean wave sizes scale with the planet.
- **Object scale** must be uniform: \`planet.scale.setScalar(s)\`. Non-uniform scale is not supported.
- **Camera near and far** don't affect planet quality, because the planet refits its own. Only the depth values written into your buffer use your camera's projection. A planet beyond your camera's far plane is still drawn, behind everything else.
- **Precision**: each planet renders relative to itself, so a planet placed 10⁶ units from the origin looks the same as one at the origin.

## Many planets

- Planets share the renderer's GPU targets. Each **visible** planet costs its own passes.
- **Planets that are not visible cost nothing.** Off-screen planets are culled, and \`planet.visible = false\` skips one.
- The **terrestrial** planet with clouds is the expensive one. Its weather maps take 9 MB close up, and much less when it is small on screen (they are sized to it: 128, 256 or 512 texels per cube face).
- \`planetRenderer.info\` → \`{ planets, culled, pending, impostors, captures }\` for the last frame.

### Distant planets: impostors

A planet whose screen radius is under \`impostorPixels\` (90 px by default) is
drawn as an **impostor**. The same pipeline renders it into a slot of a shared
HDR atlas, from the current viewpoint, and a billboard shows that picture every
frame. It looks the same as the full render, and it writes the same depth, so
your geometry still occludes it and is occluded by it. The picture is refreshed
when it goes stale: the view or sun direction moved (\`impostorAngle\`), the
distance or size changed, a parameter was edited, or \`impostorRefresh\` seconds
of planet time passed (clouds, waves). At most \`impostorUpdates\` pictures are
re-rendered per frame, stalest first.

Nothing to set up: a solar system of small planets costs a few billboards plus
a couple of small re-renders per frame. Stars are always drawn in full (their
glare spreads over the whole frame). Turn it off with \`{ impostors: false }\`.

For very distant bodies you can still swap in a static baked mesh with
\`THREE.LOD\`. \`PlanetRenderer\` only draws visible planets, and
\`renderer.render()\` updates the LOD first:

\`\`\`js
const lod = new THREE.LOD();
lod.addLevel(new Planet({ preset: 'mars', seed: 3, lightSource: sun }), 0);
lod.addLevel(await bakePlanet(renderer, { preset: 'mars', seed: 3, textureSize: 512 }), 40000);
scene.add(lod);
\`\`\`

## Loading without stalls

WebGL links a shader program on its first draw and then waits for the driver.
For the terrain shader that is seconds, during which the page is frozen.
\`PlanetRenderer\` never does that: it compiles every program a planet needs in
the background (\`KHR_parallel_shader_compile\`) and skips the planet until they
are ready (\`info.pending\`). To show a planet from its very first frame, prepare
it behind your loading screen:

\`\`\`js
await planets.prepare(scene, camera, {
  onProgress: ({ stage, progress }) => loadingBar.set(progress),   // 0..1
});
// the next planets.render() draws everything at full quality
hideLoadingScreen();
\`\`\`

\`prepare()\` compiles the programs in parallel, runs the one-time GPU bakes (cloud
noise, transmittance, first weather state) a slice per frame, and gives each
program a first draw. Pass \`{ modes: true }\` to also compile the other body types
and optional layers (clouds, rings), so that later switches never wait.
\`PlanetViewer.prepare()\` does the same and resolves once its first frame is on
the canvas.

## Performance knobs

| Parameter | Effect |
|---|---|
| \`cloudsEnabled\` | The volumetric cloud pass is the most expensive thing on a terrestrial planet |
| \`cloudQuality\` | Max raymarch steps (default 64). The step length follows the cloud structure, so most rays need far fewer |
| \`cloudResolution\` | Cloud pass resolution budget (0.25–1). Small on-screen planets get full resolution automatically, and only the cloud shell's screen rectangle is traced |
| \`chunkRes\`, \`maxDepth\`, \`splitFactor\` | Terrain LOD density: grid size per chunk, tree depth, split distance. The whole terrain is one instanced draw per shader variant |
| \`octaves\` | Noise octaves (compile-time) |
| \`scissor\` (renderer option) | Leave it on: planets only shade their screen rectangle |
| \`impostors\`, \`impostorPixels\` (renderer options) | Distant planets as billboards (see above) |

**Level of detail.** The terrain LOD is geomorphed: a chunk's vertices slide
onto its parent's grid as the camera moves away, so chunks split and merge
without any visible pop.

## Picking and placing things on a planet

\`\`\`js
const hits = raycaster.intersectObject(planet);           // sphere at planet.surfaceRadius
const dirLocal = new THREE.Vector3(0.3, 0.8, -0.5);
const base = planet.getSurfacePoint(dirLocal);            // world position on terrain or sea
building.position.copy(base);
\`\`\`

\`getSurfacePoint\` and \`getSurfaceRadius\` read a CPU mirror of the base
terrain octaves. It matches the rendered terrain closely, but not to the
finest detail octaves.

## Limitations

- Only \`PerspectiveCamera\` is supported. Orthographic cameras are skipped with a warning, and WebXR / \`ArrayCamera\` is not supported.
- There is one sun per planet.
- A planet always renders the full frame height at the output resolution. Split-screen viewports (\`setViewport\`) are not supported yet.
- Reversed-Z depth buffers are not supported.
`,ba="# API reference\n\n```js\nimport {\n  Planet, PlanetRenderer, PlanetViewer, bakePlanet, PlanetPass,\n  listPresets, findPreset, validateParams, PARAM_DOCS,\n  DEFAULT_PARAMS, PLANET_PRESETS, GAS_PRESETS, STAR_PRESETS, DEFAULT_STAR_BODY, VERSION,\n} from 'procedural-planets';\nimport { createPlanetArchive, downloadPlanetArchive, exportPlanetGLB, toGLB } from 'procedural-planets/export';\n```\n\nTypeScript declarations ship with the package (`types/index.d.ts`,\n`types/export.d.ts`, `types/simulation.d.ts`). Every parameter is typed in the `PlanetParams`\ninterface.\n\n---\n\n## `Planet` — extends `THREE.Object3D`\n\nOne procedural body: a terrestrial planet, a gas giant or a star. Add it to\nyour scene and transform or parent it like any object. It is drawn by a\n`PlanetRenderer`, not by `renderer.render()`.\n\n### `new Planet(options?)`\n\n| Option | Type | Description |\n|---|---|---|\n| `type` | `'terrestrial' \\| 'gas' \\| 'star'` | Body type. Default: the preset's type, else `'terrestrial'` |\n| `preset` | preset name | A named look ([presets.md](presets.md)). Throws if unknown or if it doesn't match `type` |\n| `params` | object | A whole parameter object (for example from the studio). Flat keys override it |\n| `lightSource` | `Object3D \\| Vector3 \\| null` | See [`lightSource`](#lightsource) |\n| `starShader` | string | Custom `starSurface()` GLSL body (stars) |\n| `terrain` | object | Where the relief comes from: `{ mode: 'procedural' }` (noise, the default), `{ mode: 'nodes', graph }` ([height node graphs](studio-interop.md#height-node-graphs)) or `{ mode: 'simulated', simulation? }` ([simulated terrain](#simulated-terrain)) |\n| `simulation` | bake, bytes or `null` | The maps of a simulated terrain, as for [`setSimulation()`](#simulated-terrain) |\n| `name` | string | `Object3D.name` |\n| *any parameter* | | `seed`, `radius`, `seaLevel`, … ([parameters.md](parameters.md)) |\n\nParameters resolve in this order: defaults ← preset ← `params` ← flat options.\nUnknown keys, and values of the wrong type, are skipped with a warning.\n\n### Properties\n\n| Property | Description |\n|---|---|\n| `planetType` | `'terrestrial' \\| 'gas' \\| 'star'` (read-only; `Object3D.type` is `'Planet'`) |\n| `params` | The current, fully resolved parameters. Treat as read-only and use `set()` |\n| `terrain` | A detached copy of the applied terrain configuration: `{ mode, graph?, simulation? }` (read-only; use `setTerrain()`) |\n| `simulation` | The frame or bake a simulated terrain is drawn from, or `null` (read-only; use `setSimulation()`) |\n| `lightSource` | Where the sunlight comes from (below) |\n| `time` | Shader clock in seconds (waves, gas flow, star surface) |\n| `cloudTime` | Integrated cloud clock |\n| `weather` | Regional, timed weather: `add` / `update` / `remove` systems, `sample`, `strike`, the weather clock ([weather.md](weather.md)) |\n| `transitioning` | Parameter keys with a `transition()` still running |\n| `boundingRadius` | Local-space radius enclosing everything drawn (atmosphere, rings, corona). Used for culling |\n| `surfaceRadius` | Local-space radius of the solid or liquid surface. Used for picking |\n| `starShaderBody` | The `starSurface()` GLSL in use |\n| `isPlanet` | `true` |\n\n#### `lightSource`\n\n- **`Object3D`**: a `Planet` star, a `PointLight`, any object. The light comes from its world position.\n- **`DirectionalLight` / `SpotLight`**: the direction from the light's target to the light, as three defines it.\n- **`Vector3`**: a world-space direction pointing *toward* the sun.\n- **`null`**: use the `sunAzimuth` / `sunElevation` parameters, in the planet's local frame.\n\n### Methods\n\n| Method | Description |\n|---|---|\n| `set(patch)` / `set(key, value)` | Set parameters live (validated; colours accept `[r,g,b]`, `'#rrggbb'`, `0xrrggbb`, `THREE.Color`). Returns `this` |\n| `get(key)` | One parameter value (colours as a fresh `[r,g,b]` array) |\n| `applyPreset(name, { setType = true })` | Apply a preset. A terrestrial preset resets all terrestrial keys first (the seed is kept). A gas or star preset resets its own domain. Switches the body type unless `setType: false` |\n| `randomizeSeed()` | New random seed; returns it |\n| `setStarShader(glsl, renderer?)` | Replace the star surface function. With a renderer, or after the first render, it is compile-checked first. Returns `{ ok, error? }` |\n| `setTerrain(terrain, { renderer? })` | `Promise`: switch the terrain source (`procedural`, `nodes`, `simulated`). With a renderer, the new shaders are compile-checked first. Resolves with `{ ok, revision, error?, diagnostics? }`; a failed candidate keeps the previous terrain |\n| `setTerrainGraph(graph, { renderer? })` | `Promise`: `setTerrain({ mode: 'nodes', graph })` |\n| `setSimulation(data)` | Give a simulated terrain its maps: a bake, its encoded bytes (`Uint8Array` / `ArrayBuffer`), a timeline keyframe, or `null` for an empty ocean world. Maps are swapped in place, no shader is recompiled. Returns `this` |\n| `getSurfaceRadius(localDir)` | Terrain radius along a local direction (CPU mirror of the base height field) |\n| `getSurfacePoint(localDir, target?)` | **World-space** point on the terrain or sea surface along a local direction |\n| `raycast(raycaster, intersects)` | `THREE.Raycaster` support (a sphere at `surfaceRadius`) |\n| `update(delta)` | Advance the clocks. `PlanetRenderer` calls this unless `autoUpdate` is off |\n| `transition(patch, { duration })` | Glide numeric / colour parameters to new values over `duration` seconds of planet time. Rebuild / re-bake keys and counts switch at once. Returns `this` |\n| `addEventListener('lightning', fn)` | Every lightning strike: `{ position (world), direction (local), intensity, ground, system }` |\n| `serialize()` | `{ app, version, mode, params, terrain, paint }`, the same shape as the studio's `planet_preset.json`. The maps of a simulated terrain are not included |\n| `clone()` / `copy(source)` | Object3D clone, including the parameters, terrain, simulation maps, light source and star shader |\n| `dispose()` | Free the planet's GPU resources |\n| `setParam(key, value)` | Low-level, **unvalidated** single-key setter (used by the studio UI) |\n\n### `Planet.fromJSON(json, options?)`\n\nBuilds a planet from any of these:\n- a studio export (`planet_preset.json` / `star_preset.json`, custom star shader included)\n- a saved studio project (`{ params }`)\n- a bare parameter object\n- a JSON string of any of the above\n\nParameter sets saved by older studio versions are migrated. `options` are\nextra constructor options, and override the loaded parameters.\n\n---\n\n## `PlanetRenderer`\n\nDraws `Planet`s with your `THREE.WebGLRenderer` (WebGL2). Create **one per\nrenderer**; it owns the GPU buffers the planets share.\n\n### `new PlanetRenderer(renderer, options?)`\n\n| Option | Default | Description |\n|---|---|---|\n| `background` | `'transparent'` | `'transparent'`: composite over your frame. `'stars'`: the farthest planet owns the frame (opaque, with a starfield) |\n| `output` | `'auto'` | `'auto'`: display for the canvas and sRGB targets, linear for linear targets. `'display'`: ACES tone mapped (sRGB). `'linear'`: premultiplied linear HDR (for HDR / composer pipelines) |\n| `depthTest` | `true` | Planets are hidden behind your geometry |\n| `depthWrite` | `true` | Planet surfaces are written into your depth buffer |\n| `scissor` | `true` | Only shade each planet's screen rectangle |\n| `autoUpdate` | `true` | Advance planet clocks from an internal clock when `render()` gets no `delta` |\n| `maxDelta` | `0.05` | Clamp for the internal clock step (seconds) |\n| `impostors` | `true` | Draw distant planets as impostors (see [embedding](embedding.md#distant-planets-impostors)) |\n| `impostorPixels` | `90` | Screen radius (px) under which a planet becomes an impostor |\n| `impostorUpdates` | `2` | Impostor pictures re-rendered per frame at most |\n| `impostorAngle` | `0.6` | View or sun direction change (degrees) that makes an impostor stale |\n| `impostorRefresh` | `0.5` | Planet-clock seconds between impostor refreshes (clouds, waves) |\n| `impostorAtlasSize` | `2048` | Largest impostor atlas edge (px); it starts at 512 (2 MB) and doubles when full |\n\n### Methods\n\n| Method | Description |\n|---|---|\n| `render(planets, camera, { target?, delta? })` | Draw every visible planet in `planets`: an object tree (e.g. your scene), a `Planet` or an array. `camera` must be a `PerspectiveCamera`. `target` defaults to the renderer's current render target and needs a depth buffer for occlusion. Call it after your opaque scene |\n| `prepare(planets, camera?, options?)` | `Promise`: get planets ready without stalling the page. Shaders compile in parallel (`KHR_parallel_shader_compile`), the one-time GPU bakes run a slice per frame, and it resolves when the next `render()` draws them at full quality: the place to hide a loading screen. Options: `modes` (also compile the other body types, default `false`), `bake` (default `true`), `target`, `onProgress({ stage, progress, stageEnd, done, total })` |\n| `compile(planets, camera?)` | `Promise`: `prepare()` without the bakes |\n| `setOptions(options)` | Change options at runtime |\n| `release(planet)` | Immediately release the cached impostor of a removed body; the caller still owns the Planet |\n| `dispose()` | Free the shared buffers (planets are disposed separately) |\n| `info` | `{ planets, culled, pending, impostors, captures }` for the last `render()` |\n| `pending` | Planets the last `render()` skipped because their shaders are still compiling |\n\n`render()` never compiles a shader on the spot. A planet whose programs are\nstill compiling in the background is skipped (`info.pending`) instead of\nfreezing the page; call `prepare()` first to show it from its first frame.\n\nThe renderer restores the host renderer's state that it touches: render\ntarget, clear colour and alpha, `autoClear`, scissor.\n\n### Streaming cleanup\n\nWhen removing a live body, call `planetRenderer.release(planet)` to return its\ncached impostor slot immediately, then remove and dispose the caller-owned\n`Planet`. `planetRenderer.dispose()` releases the shared pipeline and atlas\nwhen the entire view closes.\n\n---\n\n## `PlanetViewer`\n\nA self-contained single-planet view: its own `WebGLRenderer`, camera,\n`OrbitControls`, render loop and starfield background.\n\n### `new PlanetViewer(options)`\n\n| Option | Default | Description |\n|---|---|---|\n| `canvas` | — | Canvas to render into… |\n| `container` | — | …or an element to create a full-size canvas in (one of the two is required) |\n| `planet` | terran | A `Planet` (which the viewer won't dispose) or `Planet` options |\n| `controls` | `true` | `OrbitControls` |\n| `autoStart` | `true` | Start the render loop |\n| `pixelRatio` | `2` | Max device pixel ratio |\n| `onStats` | — | `({ fps, triangles, drawCalls, chunks, pending }) => void`, about 2 Hz |\n\n### Members\n\n| Member | Description |\n|---|---|\n| `planet`, `renderer`, `camera`, `controls`, `planetRenderer`, `canvas` | The pieces |\n| `setPlanet(planetOrOptions)` | Swap the planet; returns the new one |\n| `frame()` | Reset the camera to the default three-quarter view |\n| `start()` / `stop()` / `running` | Render loop |\n| `renderOnce()` | One frame, without advancing time |\n| `prepare({ onProgress?, modes? })` | `Promise`: compile the shaders, run the bakes and draw the first frame. Resolves once that final-quality frame is on the canvas |\n| `screenshot(w = 1920, h = 1080)` | PNG data URL at native resolution, regardless of viewport performance settings |\n| `captureThumbnail(w = 480, h, type = 'image/webp', quality)` | `Promise<string>`: a small copy of the next frame that draws the planet (no extra render) |\n| `dispose()` | Free everything (and remove the canvas it created) |\n\nThe studio's **Perf → Rendering** controls apply to all three body types.\nSet `viewer.planet.set({ renderResolution: 0.5, upscaler: 'spatial' })` to render\nat half the drawing-buffer width and height (one quarter of the pixels), then\nreconstruct the frame at the canvas's full resolution. `renderResolution`\naccepts 0.25–1 and defaults to 1; at 1 the reconstruction pass is bypassed.\n`upscaler` defaults to `'bilinear'` (hardware linear interpolation). `'spatial'`\nuses Catmull-Rom bicubic reconstruction, clamped to the local colour range to\navoid ringing, with no frame history. These settings are saved with the planet\nbut affect only `PlanetViewer`, including the studio, rather than host scenes\ndrawn with `PlanetRenderer`. Preset changes preserve them.\n\n---\n\n## `bakePlanet(renderer, options?)` → `Promise<Group>`\n\nBakes a planet into plain meshes with `MeshStandardMaterial`, lit by your\nscene's lights. See [baking.md](baking.md).\n\n| Option | Default | Description |\n|---|---|---|\n| `planet` | — | A `Planet` to bake. Otherwise the remaining options are `Planet` options (`preset`, `seed`, …) |\n| `meshResolution` | `128` | Quads per cube-face side (terrestrial) / sphere segments |\n| `textureSize` | `1024` | Texture size per cube face, or width of the equirectangular map |\n| `water` | `true` | Translucent ocean shell |\n| `atmosphere` | `true` | Fresnel atmosphere rim, or corona glow for stars |\n| `rings` | `true` | Gas giant rings |\n| `bakeLighting` | `false` | Fold a fixed sun into the textures |\n| `starMaterial` | `'basic'` | Star surface: `'basic'` (unlit) or `'standard'` (emissive) |\n| `onProgress` | — | `(message) => void` |\n\nThe returned group has a `dispose()` method, and its `userData.params` holds\nthe baked parameters.\n\n---\n\n## `PlanetPass` — EffectComposer pass\n\n`new PlanetPass(scene, camera, options?)`. Options are `PlanetRenderer`\noptions (the default `output` is `'linear'`), or `{ planetRenderer }` to reuse\none. Put it right after the `RenderPass` and end the chain with an\n`OutputPass`. See the [embedding guide](embedding.md#effectcomposer).\n\n---\n\n## Simulated terrain\n\nA terrestrial planet's relief and climate can come from a simulation of its\nhistory: plate tectonics, river erosion, winds and rain. The simulation runs\nonce and gives a set of maps, the **bake**, that a `Planet` in\n`terrain.mode: 'simulated'` is drawn from. The guide is\n[simulation.md](simulation.md).\n\nEverything in this section is also exported by `procedural-planets/simulation`,\nan entry point without three.js or the engine, for a Web Worker or Node.js\n(types in `types/simulation.d.ts`).\n\n```js\nimport {\n  simulatePlanet, runSimulation, normalizeSimSettings, simulationKey,\n  encodeSimBake, decodeSimBake, frameBiomes, riverSegments,\n  SIM_DEFAULTS, SIM_QUALITY, SIM_BIOMES, SIM_SEA_LEVEL, SIM_KM_RANGE, SIM_VERSION, RIVER_STRIDE,\n} from 'procedural-planets';\n\nconst result = await simulatePlanet({ seed: 42, plates: 12, duration: 600 }, {\n  onProgress: ({ phase, progress, t }) => console.log(phase, progress, t),\n  onFrame: (frame) => planet.setSimulation(frame),\n});\nplanet.setSimulation(result.bake);\n```\n\n### Functions\n\n| Function | Description |\n|---|---|\n| `simulatePlanet(settings?, options?)` | `Promise<{ bake, encoded, events } \\| null>`: run a simulation on the calling thread in short slices. Options: `onProgress({ phase, progress, t })`, `onFrame(frame)` (the timeline's keyframes), `signal` (an `AbortSignal`; the promise then resolves with `null`), `sliceMs` (default `24`, the time worked before yielding to the page), `encode` (default `true`; `false` skips the compression and gives `encoded: null`) |\n| `runSimulation(settings?, { encode = true })` | The same simulation as a synchronous generator, with no dependency on three.js or the DOM: drain it in a Web Worker. Yields `{ type: 'progress', phase, progress, t }`, `{ type: 'frame', frame }`, then `{ type: 'done', bake, encoded, events }` |\n| `normalizeSimSettings(input?)` | A complete, clamped settings object. Unknown keys are dropped |\n| `simulationKey(input?)` | A string identifying the result of these settings (`sim2-…`): equal keys, equal planets. Use it as a cache key |\n| `encodeSimBake(bake)` | Compress a bake or a keyframe into one `Uint8Array` (lossless; about 1 MB at `standard` quality) |\n| `decodeSimBake(bytes)` | The bake back from its bytes (`Uint8Array` or `ArrayBuffer`). Throws on data that is not a bake |\n| `frameBiomes(frame)` | `Uint8Array`: a biome per texel, as an index into `SIM_BIOMES` |\n| `riverSegments(rivers, steps = 4)` | A bake's river network as straight pieces, `steps` per reach, in degrees: a `Float32Array` of 6 values per piece (longitude, latitude and strength 0–1 of its upstream end, then of its downstream end). For a map or your own geometry |\n\n### Settings\n\n| Key | Default | Range | Meaning |\n|---|---|---|---|\n| `seed` | `1337` | integer | Everything derives from it |\n| `plates` | `12` | 4 – 24 | Tectonic plates at the start |\n| `duration` | `600` | 50 – 3000 | Simulated time, in million years |\n| `land` | `0.3` | 0.08 – 0.7 | Share of the surface above the sea |\n| `plateSpeed` | `1` | 0.3 – 2.5 | 1 = Earth's plates |\n| `erosion` | `1` | 0 – 2.5 | River and weathering strength |\n| `temperature` | `0` | −25 – 25 | Global offset, degrees C |\n| `rainfall` | `1` | 0.2 – 2.5 | 1 = Earth's mean precipitation |\n| `quality` | `'standard'` | `'draft'`, `'standard'`, `'high'` | Resolution of the plates and of the maps |\n\n### Frames and bakes\n\nA frame is a set of latitude / longitude maps of `width` × `height` texels\n(row 0 at the south pole, column 0 at longitude −180°), at the simulated time\n`t` (million years):\n\n| Field | Type | Content |\n|---|---|---|\n| `elevation` | `Int16Array` | km × 2000, sea level at 0 |\n| `ruggedness` | `Uint8Array` | How folded the crust is |\n| `climate` | `Uint8Array` (RGBA) | Sea-level temperature, moisture index, continentality, river strength |\n| `precip` | `Uint8Array` | Precipitation, square-root coded |\n| `plates` | `Uint8Array` | Plate id |\n| `boundaries` | `Uint8Array` | 0 none, 1 convergent, 2 divergent, 3 transform |\n| `rivers` | `Float32Array` | Bakes only: the river network, `RIVER_STRIDE` (8) values per reach, a quadratic Bézier on the sphere: longitude and latitude (radians) of its upstream end, of its control point and of its downstream end, then its strength (0–1) upstream and downstream |\n| `stats` | object | `{ land, ice, peak, deep, meanTemp, landRain, plates }`: shares of the surface, km, °C, mm a year |\n\nA bake is the final frame at full resolution, plus `key` (its\n`simulationKey`), `settings` and `events`: `{ t, type, plates }` with `type`\none of `'collision'`, `'rift'`, `'subducted'`.\n\nThe planet draws the rivers of a bake as water, from the curves themselves\n(a smooth ribbon at any zoom, with a bed cut into the relief); the\n`riverWidth` parameter scales them and `0` removes them. Keyframes carry no\nriver network, and neither do bakes encoded by version 0.6.0: they load as\nthey are, without rivers.\n\n### Constants\n\n| Export | Description |\n|---|---|\n| `SIM_DEFAULTS` | The default settings (frozen) |\n| `SIM_QUALITY` | Per quality: `{ tect, fine, frames }`, the cube-face resolution of the plates and of the relief, and the number of keyframes. Maps are `4 × fine` by `2 × fine` texels |\n| `SIM_BIOMES` | The biomes: `{ id, label, color: [r, g, b] }` (0–255), indexed by `frameBiomes()` |\n| `SIM_SEA_LEVEL` | `0.4`: the `seaLevel` parameter a simulated planet expects |\n| `SIM_KM_RANGE` | `15`: kilometres of relief per unit of height above the sea |\n| `SIM_VERSION` | Version of the simulation model, part of every `simulationKey` |\n| `RIVER_STRIDE` | `8`: values per reach of a river network (`bake.rivers`) |\n\n---\n\n## Helpers and data\n\n| Export | Description |\n|---|---|\n| `listPresets()` | `{ terrestrial: string[], gas: string[], star: string[] }` |\n| `findPreset(name)` | `{ mode, preset: { label, patch } }` or `null` |\n| `validateParams(patch)` | `{ params, unknown, invalid }`: normalised values, plus the keys that were rejected |\n| `normalizeParam(key, value)` | `{ ok, value }` for one key |\n| `resolvePlanetParams(options)` | The full parameter object that `new Planet(options)` would use |\n| `migrateParams(params, …)` | Upgrade an old studio parameter set |\n| `PARAM_DOCS` | Metadata per parameter: `{ domain, group, label, type, default, description, min?, max?, step?, structural? }`. Handy for building UIs |\n| `DEFAULT_PARAMS`, `GAS_DEFAULTS`, `STAR_DEFAULTS` | Defaults |\n| `PLANET_PRESETS`, `GAS_PRESETS`, `STAR_PRESETS` | Preset tables `{ name: { label, patch } }` |\n| `DEFAULT_STAR_BODY` | The default `starSurface()` GLSL (a starting point for `setStarShader`) |\n| `PLANET_TYPES` | Type name → render mode |\n| `WEATHER_TYPES`, `MAX_WEATHER_SYSTEMS` | Weather system kinds and the GPU slot count |\n| `normalizeWeatherSystem(def)` | A completed, validated weather system definition (or `null`) |\n| `latLonToDirection(lat, lon)`, `directionToLatLon(dir)` | Degrees ↔ planet-local direction (the weather convention) |\n| `VERSION` | Package version |\n\n---\n\n## `procedural-planets/export`\n\nThis is a separate entry point, so the core package doesn't bundle `fflate`\nor three's exporters.\n\n| Function | Description |\n|---|---|\n| `createPlanetArchive(renderer, planet, options?)` | Bake and package a planet like the studio's Export button. Returns `{ blob, filename, files }` |\n| `downloadPlanetArchive(renderer, planet, options?)` | The same, then trigger a browser download |\n| `exportPlanetGLB(renderer, planet, options?)` | Bake to a binary glTF (`Uint8Array`). Options as `bakePlanet` |\n| `toGLB(object)` | Binary glTF of any `Object3D` |\n| `downloadBlob(blob, filename)` | Browser download helper |\n\nArchive options:\n\n| Option | Default | Description |\n|---|---|---|\n| `format` | `'glb'` | `'glb'`, or `'obj'` (+ PNG textures) |\n| `meshResolution` | `128` | |\n| `textureSize` | `1024` | |\n| `water` | `false` | Ocean shell |\n| `bakeLighting` | `false` | |\n| `includeMesh` | `true` | |\n| `bakeColor` | `true` | |\n| `preset` | `true` | Include the parameter JSON |\n| `onProgress` | — | |\n\n## Runtime paint layers\n\n`Planet.serialize()` includes an explicit `paint` section, independent from\n`params`, `terrain` and editor data. `Planet.fromJSON()` and `clone()` restore it.\nOld JSON without paint remains unpainted. Terrestrial surface queries and GPU\nterrain displacement both use:\n\n```js\nfinalRadius = radius + baseElevation(direction) + paintHeightOffset(direction);\n```\n\n`getBaseElevation(localDirection)` returns the procedural/node elevation before\npaint, in local units. `getSurfaceRadius(localDirection)` includes painted height.\n`getSurfacePoint()` additionally respects the existing ocean level. Painted terrestrial\nraycasting refines against the displaced terrain; unpainted planets retain legacy\napproximate sphere raycasting. Gas/star radius queries ignore\nretained terrestrial paint.\n\n```js\nconst snapshot = planet.serialize();\nconst restored = Planet.fromJSON(snapshot);\nrestored.setPaint(snapshot.paint); // restore just the runtime layers\nrestored.setPaint(null);           // clear just paint\n```\n\n`planet.paint` is a detached `SerializedPlanetPaint` snapshot. Version 1 uses\n`mapping: 'cube-vertices'`, a `resolution` of 16–512 quads per face (Studio: 256),\n`encoding: 'sparse-zlib-f32le'`, and base64 `data`. Only nonempty 16×16 tiles are\nstored, with six Float32 channels per vertex: signed height delta, coast/seabed,\nsand, vegetation, rock and snow. The payload stores tile coordinates and\nlittle-endian floats with lossless zlib compression. Consumers should preserve\nthis versioned section rather than hand-editing binary samples.\n\nMalformed/unsupported paint documents throw before changing the live layers.\nPaint textures allocate lazily, so unpainted planets retain the previous runtime\nmemory profile. React and the Studio paint controller are not part of the public\nlibrary. The runtime accepts saved paint; editor-specific brush APIs remain internal.\n",ya="<!-- GENERATED by scripts/gen-param-docs.mjs from src/engine/presets.js + src/components/panels.jsx — do not edit by hand. -->\n# Parameter reference\n\nEvery Planet is driven by one flat parameter object (the same keys the studio\nedits). Pass them to the constructor (`new Planet({ radius: 3000 })`), change\nthem live with `planet.set({...})`, read them with `planet.get(key)`.\n\n- **Colours** are sRGB albedos in 0–1: `[r, g, b]`, or `'#rrggbb'`, `0xrrggbb`, `THREE.Color`.\n- **Ranges** are the studio slider ranges — a sensible envelope, not a hard limit.\n- **Structural** keys rebuild the terrain LOD world (not a per-frame operation).\n- The three domains are independent: a gas giant ignores the terrestrial keys and vice versa, so\n  one parameter object can hold all three looks (`mode` picks the one rendered).\n\n## Terrestrial planets\n\n### General\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `mode` | string | `'planet'` |  | Body type: 'planet' (terrestrial), 'gas' or 'star'. Prefer the Planet `type` option. |\n| `renderVersion` | number | `3` |  | Look-model version of the parameter set (used to migrate old studio projects). Leave as is. |\n| `seed` | number | `1337` |  | Random seed: every procedural field (terrain, clouds, bands, spots) derives from it. |\n\n### Planet\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `radius` | number | `2000` | 600 – 6000 | Planet radius in local units (world units at scale 1). |\n| `heightScale` | number | `80` | 20 – 400 | Terrain relief: height of the highest peaks above the base radius, in local units. |\n| `seaLevel` | number | `0.42` | 0 – 0.9 | Sea level, as a fraction of heightScale above the base radius. |\n| `unitScale` | number | `100` | 10 – 1000 | Metres per world unit: sizes the trees and the surface walk |\n\n### Noise\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `noiseScale` | number | `2.6` | 0.5 – 8 | Base frequency of the continent noise (higher = more, smaller landmasses). |\n| `octaves` | number (structural) | `6` | 3 – 8 | Compile-time define (material rebuild) — Rebuilds the shaders |\n| `persistence` | number | `0.52` | 0.3 – 0.7 | Amplitude falloff between noise octaves (higher = rougher terrain). |\n| `lacunarity` | number | `2.05` | 1.5 – 3 | Frequency step between noise octaves. |\n| `warp` | number | `0.65` | 0 – 2 | Domain warp strength: folds and twists coastlines and ranges. |\n| `continents` | number | `0.75` | 0 – 1 | Shapes broad ocean basins and coherent landmasses (Earth-like hypsometry). |\n\n### Mountains & craters\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `ridge` | number | `0.55` | 0 – 1.5 | Strength of the ridged mountain ranges along tectonic belts. |\n| `mountainScale` | number | `2.4` | 1 – 6 | Frequency of the mountain ridges. |\n| `craters` | number | `0` | 0 – 1 | Impact crater amount (0 = none). |\n| `craterScale` | number | `6` | 2 – 16 | Crater frequency (higher = smaller craters). |\n| `erosion` | number | `0.5` | 0 – 1 | Drainage network cut into slopes (branching gullies), seen up close (0 = off) — Wears steep flanks into smooth slopes and cuts drainage gullies; crests keep their detail |\n\n### Lighting\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `sunAzimuth` | number | `100` | 0 – 360 | Degrees (3/4 light from the default camera) |\n| `sunElevation` | number | `18` | -30 – 90 | Sun elevation |\n| `sunIntensity` | number | `1` | 0.2 – 2.5 | Sun intensity |\n| `ambient` | number | `0.25` | 0 – 0.8 | Sky light strength — Diffuse light from the sky dome (fades out on the night side) |\n| `exposure` | number | `1` | 0.3 – 3 | Camera exposure before the filmic tone map |\n\n### Stylized shading\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `toonEnabled` | boolean | `false` |  | Optional cartoon banding of the sun term |\n| `toonBands` | number | `4` | 2 – 8 | Bands |\n| `toonSoftness` | number | `0.06` | 0 – 0.3 | Band softness |\n\n### Surface palette\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `bandSoftness` | number | `0.05` | 0.005 – 0.2 | Biome transition width — Width of the transitions between biomes |\n| `colSand` | color | `[0.78, 0.71, 0.56]` | sRGB 0 – 1 | Beach / low coast colour (sRGB albedo). |\n| `colRock` | color | `[0.42, 0.38, 0.34]` | sRGB 0 – 1 | Bare rock / cliff colour (sRGB albedo). |\n| `colSnow` | color | `[0.93, 0.95, 0.97]` | sRGB 0 – 1 | Snow and ice colour (sRGB albedo). |\n\n### Snow & poles\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `snowLine` | number | `0.62` | 0.1 – 1.2 | 0..1 height above sea where snow starts (equator) — Altitude where snow starts at the equator (drops toward the poles) |\n| `polarCaps` | number | `0.55` | 0 – 1 | 0..1 extent of polar ice (land + sea ice) — Extent of the polar ice sheets and sea ice |\n\n### Climate\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `biomeAmount` | number | `1` | 0 – 1 | 0 = plain altitude ramp, 1 = full biome map |\n| `tempBias` | number | `0` | -1 – 1 | -1 frozen .. +1 scorching — Shifts the whole planet colder or hotter |\n| `moistureScale` | number | `2` | 0.5 – 5 | Frequency of the moisture field |\n| `biomeVariety` | number | `1` | 0 – 1 | Regional Earth biomes: rainforest, red desert, salt pans, wetlands, alpine (0 = off) — Earth-like extras: temperate rainforest, red rock desert, salt pans, wetlands, alpine meadows |\n| `biomeNatural` | number | `0` | 0 – 1 | Natural colours: biomes grade into one another, vegetation thins with drought and altitude, quiet coasts (0 = flat biome colours) |\n\n### Cold biomes\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `bioTundra` | color | `[0.42, 0.4, 0.32]` | sRGB 0 – 1 | Cold + dry biome colour (sRGB albedo). |\n| `bioSteppe` | color | `[0.48, 0.46, 0.3]` | sRGB 0 – 1 | Cold + mid-moisture biome colour (sRGB albedo). |\n| `bioTaiga` | color | `[0.15, 0.22, 0.14]` | sRGB 0 – 1 | Cold + wet biome colour (sRGB albedo). |\n\n### Temperate biomes\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `bioShrub` | color | `[0.5, 0.44, 0.3]` | sRGB 0 – 1 | Temperate + dry biome colour (sRGB albedo). |\n| `colGrass` | color | `[0.3, 0.38, 0.17]` | sRGB 0 – 1 | Temperate grassland colour (sRGB albedo). |\n| `colForest` | color | `[0.15, 0.24, 0.11]` | sRGB 0 – 1 | Temperate forest colour (sRGB albedo). |\n\n### Hot biomes\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `bioDesert` | color | `[0.82, 0.68, 0.48]` | sRGB 0 – 1 | Hot + dry biome colour (sRGB albedo). |\n| `bioSavanna` | color | `[0.55, 0.48, 0.28]` | sRGB 0 – 1 | Hot + mid-moisture biome colour (sRGB albedo). |\n| `bioJungle` | color | `[0.09, 0.19, 0.07]` | sRGB 0 – 1 | Hot + wet biome colour (sRGB albedo). |\n\n### Regional biomes\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `bioRainforest` | color | `[0.08, 0.17, 0.1]` | sRGB 0 – 1 | Temperate rainforest (cool, very wet) |\n| `bioRockDesert` | color | `[0.66, 0.42, 0.27]` | sRGB 0 – 1 | Red rock / gravel desert (hot, dry uplands) |\n| `bioSaltFlat` | color | `[0.86, 0.84, 0.8]` | sRGB 0 – 1 | Salt pans (driest interior lowlands) |\n| `bioWetland` | color | `[0.22, 0.28, 0.16]` | sRGB 0 – 1 | Marshes (wet, flat lowlands by the sea) |\n| `bioAlpine` | color | `[0.46, 0.5, 0.3]` | sRGB 0 – 1 | Alpine meadows (above the tree line) |\n\n### Ocean\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `colDeep` | color | `[0.02, 0.075, 0.17]` | sRGB 0 – 1 | Deep-water body colour (scattering) |\n| `colShallow` | color | `[0.3, 0.74, 0.74]` | sRGB 0 – 1 | Tint after one clarity depth of water |\n| `waterEnabled` | boolean | `true` |  | Render the ocean. |\n| `waterClarity` | number | `0.07` | 0.005 – 0.4 | Clarity depth, fraction of heightScale — How deep light reaches before the water takes the shallow tint (fraction of the terrain relief) |\n| `waterSpec` | number | `1` | 0 – 2 | Sun glint strength |\n| `waterEmissive` | number | `0` | 0 – 1 | 1 = molten (lava seas) — Self-lit liquid (lava seas); foam becomes cooled crust |\n\n### Foam\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `colFoam` | color | `[0.92, 0.95, 0.96]` | sRGB 0 – 1 | Surf foam / sea ice crust colour (sRGB albedo). |\n| `foamWidth` | number | `0.25` | 0 – 1 | Width of the swash line, surf zone and wet sand along the coasts |\n| `foamAmount` | number | `1` | 0 – 2 | Overall foam strength (shore + whitecaps). |\n| `whitecaps` | number | `0.3` | 0 – 1 | Breaking crests in windy open water |\n\n### Trees\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `treesEnabled` | boolean | `true` |  | Trees |\n| `treeDensity` | number | `0.9` | 0 – 1 | Forest cover where the climate allows trees (0 = none, 1 = closed canopy) |\n| `treeHeight` | number | `22` | 4 – 60 | Mean tree height, metres (see unitScale) |\n| `treeDistance` | number | `4000` | 500 – 12000 | How far trees are drawn, metres |\n| `treeWind` | number | `1` | 0 – 3 | Sway in the wind — Sway of the crowns and leaves |\n| `colTreeLeaf` | color | `[0.33, 0.47, 0.17]` | sRGB 0 – 1 | Broadleaf foliage |\n| `colTreeTropical` | color | `[0.25, 0.45, 0.13]` | sRGB 0 – 1 | Tropical hardwood foliage |\n| `colTreeConifer` | color | `[0.19, 0.32, 0.16]` | sRGB 0 – 1 | Conifer needles |\n| `colTreePalm` | color | `[0.44, 0.54, 0.21]` | sRGB 0 – 1 | Palm fronds |\n| `colTreeBark` | color | `[0.42, 0.35, 0.28]` | sRGB 0 – 1 | Bark |\n\n### Water\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `waterOpacity` | number | `0.78` |  | Export-only (glTF ocean shell) |\n\n### Waves\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `waveSize` | number | `6` | 0.5 – 40 | Longest wavelength, world units |\n| `waveHeight` | number | `0.8` | 0 – 2 | Wave steepness / roughness — Steepness: calm mirror to rough sea |\n| `waveSpeed` | number | `1` | 0 – 3 | Wave animation speed. |\n\n### Rivers\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `riverWidth` | number | `1` | 0 – 2 | Width of the rivers of a simulated terrain (1 = to the simulation's scale, 0 = no rivers) |\n\n### Clouds\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `cloudsEnabled` | boolean | `true` |  | Render the volumetric cloud layer (and its shadows). |\n| `cloudModel` | string | `'classic'` |  | Cloud renderer: 'classic' or 'v2' (billowy weather-map cumulus) |\n| `cloudCoverage` | number | `0.45` | 0 – 1 | Fraction of the sky covered by clouds. |\n| `cloudSoftness` | number | `0.18` | 0.01 – 0.5 | Width of the coverage falloff (wispy edges) — How gradually systems thin out into broken fields |\n| `cloudDensity` | number | `0.8` | 0.1 – 2 | Optical thickness |\n| `cloudShadowStrength` | number | `0.6` | 0 – 1 | Darkness of the shadows clouds cast on the ground and sea. |\n\n### Shape & motion\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `cloudScale` | number | `3.2` | 1 – 10 | Weather-system frequency — Frequency of weather systems |\n| `cloudDetail` | number | `0.7` | 0 – 1 | Erosion strength — Wispy bottoms / billowy tops |\n| `cloudDetailScale` | number | `1` | 0.3 – 3 | Size of the billows |\n| `cloudAltitude` | number | `0.004` | 0 – 0.03 | Cloud base above sea level, fraction of radius |\n| `cloudThickness` | number | `0.009` | 0.002 – 0.03 | Shell thickness, fraction of radius — Depth of the cloud layer (fraction of radius) |\n| `cloudSpeed` | number | `0.6` | 0 – 3 | Cloud drift / evolution speed. |\n| `cloudTowering` | number | `0.55` | 0 – 1 | Vertical development: low flat decks .. tall towering cumulonimbus |\n| `cloudShear` | number | `0.25` | 0 – 1 | Wind shear: towers lean downwind — Upper winds carry cloud tops downstream: towers lean |\n| `cloudCellSize` | number | `1` | 0.3 – 4 | V2: size of the cumulus cells / formations (higher = larger) |\n\n### Quality\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `cloudQuality` | number | `64` | 24 – 128 | Max raymarch steps — Maximum raymarch steps through the cloud layer |\n| `cloudResolution` | number | `0.5` | 0.25 – 1 | Cloud pass resolution scale — Pixel budget of the cloud pass when the planet fills the screen — a smaller planet automatically gets full-resolution clouds |\n\n### Colors\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `cloudColor` | color | `[1, 1, 1]` | sRGB 0 – 1 | Sunlit cloud tint (sRGB). |\n| `cloudShadow` | color | `[0.78, 0.84, 0.95]` | sRGB 0 – 1 | Ambient (sky-lit) tint |\n\n### Light\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `cloudSilverLining` | number | `1` | 0 – 2 | Forward-scattering glow on cloud edges toward the sun |\n\n### Weather\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `weatherEnabled` | boolean | `true` |  | Render regional weather: storm systems, hurricanes, rain and lightning (needs cloudsEnabled). |\n| `weatherSpeed` | number | `1` | 0 – 5 | Weather clock rate: lifecycles, storm tracks, lightning — Clock of the weather systems: lifecycles, storm tracks, lightning |\n| `weatherSystems` | array | `[]` |  | Pinned weather systems saved with the planet: [{ type: storm \\| hurricane \\| rain \\| clear, lat, lon, radius, intensity, ... }] (see docs/weather.md). |\n\n### Storm systems\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `stormCount` | number | `2` | 0 – 6 | Procedural thunderstorm clusters / rain fronts alive at once |\n| `hurricaneCount` | number | `1` | 0 – 3 | Procedural tropical cyclones alive at once |\n| `stormSize` | number | `1` | 0.3 – 2.5 | Size multiplier of the procedural systems |\n| `stormLifetime` | number | `120` | 20 – 600 | Mean lifetime of a procedural system (weather seconds) |\n\n### Rain\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `rainAmount` | number | `0.5` | 0 – 1 | Precipitation: rain shafts, darker storm clouds, wet ground |\n| `rainColor` | color | `[0.6, 0.64, 0.7]` | sRGB 0 – 1 | Rain shafts / curtains tint |\n\n### Lightning\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `lightningAmount` | number | `0.5` | 0 – 1 | Strike frequency in storms — Strike rate in thunderstorms and hurricane eyewalls |\n| `lightningBrightness` | number | `1` | 0 – 3 | Lightning flash brightness. |\n| `lightningColor` | color | `[0.78, 0.84, 1]` | sRGB 0 – 1 | Lightning flash / bolt colour (sRGB). |\n\n### Atmosphere\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `atmoEnabled` | boolean | `true` |  | Render atmospheric scattering. |\n| `atmoColor` | color | `[0.35, 0.6, 1]` | sRGB 0 – 1 | Rayleigh tint (blue = Earth) |\n| `atmoStrength` | number | `1` | 0 – 3 | Air density — Air density — 1 matches Earth's optical depth at any planet size |\n| `atmoHeight` | number | `0.045` | 0.01 – 0.12 | Thickness, fraction of radius — Atmosphere thickness as a fraction of the radius |\n| `atmoHaze` | number | `0.3` | 0 – 1 | Aerosols / dust (Mie) |\n\n### Rendering\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `renderResolution` | number | `1` |  | PlanetViewer render scale per axis (0.25–1); 1 = native resolution |\n| `upscaler` | string | `'bilinear'` |  | PlanetViewer reconstruction: 'bilinear' or 'spatial' (clamped bicubic) |\n\n### LOD\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `chunkRes` | number (structural) | `32` | 8 – 64 | Grid quads per chunk side (rebuild) |\n| `maxDepth` | number (structural) | `7` | 2 – 11 | Quadtree depth (rebuild): detail of the ground up close — Quadtree subdivision limit (rebuild) |\n| `splitFactor` | number | `2.4` | 1.2 – 4 | LOD split distance, in node sizes — Higher = subdivide sooner (more detail, more chunks) |\n\n### Performance / render\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `analyticTerrainDepth` | boolean (structural) | `false` |  | Correct triangulated depth for shallow physical relief; requires fragment depth support |\n\n### Debug\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `wireframe` | boolean | `false` |  | Draw the terrain LOD chunks as wireframe (debug). |\n\n## Gas giants\n\n### Bands\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `gasBandCount` | number | `18` | 2 – 32 | Belts + zones, pole to pole |\n| `gasContrast` | number | `0.6` | 0 – 1 | Belt / zone contrast — Brightness difference between dark belts and bright zones |\n| `gasBandWarp` | number | `0.5` | 0 – 1.5 | Band edge waviness — How much the band edges meander |\n| `gasPolarHaze` | number | `0.55` | 0 – 1 | Polar region extent / haze — Banding dissolves into cyclones under a haze toward the poles |\n\n### Flow\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `gasWarp` | number | `0.75` | 0 – 1.5 | Eddy turbulence in the shear zones — Eddies in the shear zones between belts and zones |\n| `gasScale` | number | `3` | 0.8 – 8 | Eddy size (frequency) — Frequency of the turbulent eddies |\n| `gasFlowSpeed` | number | `1` | 0 – 3 | Jet + churn speed — Zonal jet + churn speed |\n\n### Body\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `gasLimb` | number | `0.5` | 0 – 1 | Minnaert limb darkening |\n| `gasTilt` | number | `8` | 0 – 90 | Axial tilt (degrees) — Tilt of the spin axis (and the ring plane), degrees |\n\n### Storms\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `gasStormsEnabled` | boolean | `true` |  | Render the great spot and the small storm ovals. |\n| `gasGreatSpot` | number | `0.65` | 0 – 1 | Great storm size (0 = none) — Size of the giant anticyclone (0 = none) |\n| `gasStorms` | number | `0.5` | 0 – 1 | Small oval count — Number of smaller vortices (white ovals, dark barges) |\n| `gasStormScale` | number | `1` | 0.3 – 3 | Small oval size |\n\n### Cloud colors\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `gasColorZone` | color | `[0.82, 0.74, 0.6]` | sRGB 0 – 1 | Bright zone colour (sRGB albedo). |\n| `gasColorBelt` | color | `[0.56, 0.4, 0.29]` | sRGB 0 – 1 | Dark belt colour (sRGB albedo). |\n| `gasColorAccent` | color | `[0.68, 0.38, 0.23]` | sRGB 0 – 1 | Turbulent eddy accent colour (sRGB albedo). |\n| `gasColorStorm` | color | `[0.7, 0.33, 0.2]` | sRGB 0 – 1 | Storm / great spot colour (sRGB albedo). |\n| `gasColorPolar` | color | `[0.52, 0.53, 0.56]` | sRGB 0 – 1 | Polar region colour (sRGB albedo). |\n\n### Atmosphere\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `gasAtmoColor` | color | `[0.55, 0.68, 1]` | sRGB 0 – 1 | High haze Rayleigh tint |\n| `gasAtmoStrength` | number | `0.15` | 0 – 2 | Air above the cloud tops |\n| `gasAtmoHaze` | number | `0.5` | 0 – 1 | Aerosol haze (Mie) |\n\n### Rings\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `gasRingsEnabled` | boolean | `false` |  | Render the ring system. |\n| `gasRingInner` | number | `1.25` | 1.05 – 3 | X radius — Inner edge, in planet radii |\n| `gasRingOuter` | number | `2.25` | 1.2 – 4 | Outer edge, in planet radii |\n| `gasRingOpacity` | number | `1` | 0 – 2 | Optical depth scale |\n| `gasRingColor` | color | `[0.86, 0.8, 0.69]` | sRGB 0 – 1 | Ring particle colour (sRGB albedo). |\n\n## Stars\n\n### Photosphere\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `starTemperature` | number | `5772` | 2000 – 30000 | Effective temperature (K) — the Sun |\n| `starBrightness` | number | `1` | 0.2 – 5 | Emitted radiance (drives glare / bloom) |\n| `starLimbDarken` | number | `1` | 0 – 1.5 | 1 = solar limb darkening — 1 = solar; the limb also reddens |\n\n### Colors\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `starTint` | color | `[1, 0.98, 0.7]` | sRGB 0 – 1 | Artistic filter over the blackbody colour: a real 5772 K disc is a pale peach-white on screen; this warms it toward the familiar golden Sun |\n| `starCoronaColor` | color | `[1, 0.94, 0.86]` | sRGB 0 – 1 | Corona |\n| `starChromoColor` | color | `[1, 0.3, 0.22]` | sRGB 0 – 1 | H-alpha chromosphere / prominences |\n\n### Convection\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `starNoiseScale` | number | `3` | 0.5 – 8 | Granulation scale — Size of the convection cells (larger = smaller cells) |\n| `starTurbulence` | number | `0.6` | 0 – 1.5 | Supergranulation network / mottling |\n| `starGranules` | number | `0.9` | 0 – 1.5 | Granulation contrast — Contrast between bright cells and dark lanes |\n| `starFlowSpeed` | number | `1` | 0 – 3 | Convection + rotation speed |\n| `starFaculae` | number | `0.8` | 0 – 1.5 | Bright network toward the limb — Bright magnetic network, strongest toward the limb |\n\n### Sunspots\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `starSpotsEnabled` | boolean | `true` |  | Render sunspots. |\n| `starSpots` | number | `0.4` | 0 – 1 | Sunspot coverage — Magnetic activity: spot coverage in the active belts |\n| `starSpotScale` | number | `2.4` | 0.5 – 8 | Active-region size (frequency) — Frequency of the active regions (larger = smaller groups) |\n\n### Glare\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `starBloom` | number | `1` | 0 – 3 | Glare / bloom strength — Glare spreading from the overexposed disc |\n\n### Motion\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `starPulseAmount` | number | `0` | 0 – 0.08 | Radius breathing (pulsating variables) |\n| `starPulseSpeed` | number | `1.2` | 0 – 4 | Speed of the radius breathing (starPulseAmount). |\n\n### Corona\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `starCoronaEnabled` | boolean | `true` |  | Render the corona / streamers around the disc. |\n| `starCoronaSize` | number | `0.6` | 0 – 1.5 | Halo extent (fraction of radius) — Extent of the outer corona |\n| `starCoronaStrength` | number | `0.6` | 0 – 2 | Strength |\n| `starFlares` | number | `0.7` | 0 – 1.5 | Streamer contrast in the corona — Contrast of the radial streamers |\n\n### Limb\n\n| Key | Type | Default | Range | Description |\n|---|---|---|---|---|\n| `starProminences` | number | `0.5` | 0 – 1.5 | Limb prominences — Glowing plasma loops rising off the limb |\n\n",va="<!-- GENERATED by scripts/gen-param-docs.mjs from src/engine/presets.js — do not edit by hand. -->\n# Presets\n\nA preset is a named patch over the default parameters. Pick one with\n`new Planet({ preset: 'desert' })` (the body type follows the preset) or\n`planet.applyPreset('desert')`, then override anything:\n`new Planet({ preset: 'desert', seed: 7, seaLevel: 0.2 })`. `listPresets()`\nreturns the names by type at runtime.\n\n## Terrestrial (`type: 'terrestrial'`)\n\n| Preset | Label | Keys changed | Highlights |\n|---|---|---|---|\n| `terran` | Terran | — (the defaults) |  |\n| `desert` | Desert | 34 | `seaLevel: 0.3`, `tempBias: 0.75`, `cloudCoverage: 0.22`, `polarCaps: 0.35`, `hurricaneCount: 0`, `stormCount: 1`, `rainAmount: 0.2` |\n| `ice` | Ice | 25 | `seaLevel: 0.38`, `tempBias: -0.8`, `cloudCoverage: 0.6`, `polarCaps: 1`, `hurricaneCount: 0`, `stormCount: 2` |\n| `moon` | Moon | 23 | `seaLevel: 0`, `waterEnabled: false`, `craters: 0.9`, `cloudsEnabled: false`, `atmoEnabled: false`, `polarCaps: 0` |\n| `lava` | Lava | 27 | `seaLevel: 0.36`, `waterEmissive: 1`, `cloudsEnabled: false`, `atmoStrength: 0.8`, `polarCaps: 0` |\n| `ocean` | Ocean | 17 | `seaLevel: 0.52`, `tempBias: 0.25`, `cloudCoverage: 0.52`, `atmoStrength: 1.1`, `hurricaneCount: 2`, `stormCount: 3`, `rainAmount: 0.65` |\n| `mars` | Mars | 24 | `seaLevel: 0`, `waterEnabled: false`, `craters: 0.45`, `cloudsEnabled: false`, `atmoStrength: 0.35`, `polarCaps: 0.55` |\n| `swamp` | Swamp | 42 | `seaLevel: 0.5`, `tempBias: 0.35`, `cloudCoverage: 0.58`, `polarCaps: 0.15`, `hurricaneCount: 0`, `stormCount: 4`, `rainAmount: 0.85` |\n| `alien` | Alien | 34 | `tempBias: 0.2`, `atmoStrength: 1.2` |\n| `ashen` | Ashen | 38 | `seaLevel: 0.24`, `waterEmissive: 1`, `cloudCoverage: 0.45`, `atmoStrength: 0.9`, `polarCaps: 0`, `hurricaneCount: 0`, `stormCount: 4`, `rainAmount: 0.4` |\n| `candy` | Candy | 32 | `cloudCoverage: 0.4` |\n\n## Gas giants (`type: 'gas'`)\n\n| Preset | Label | Keys changed | Highlights |\n|---|---|---|---|\n| `gasGiant` | Jovian | — (the defaults) |  |\n| `ringed` | Ringed | 23 | `gasBandCount: 20`, `gasRingsEnabled: true`, `gasTilt: 26.7`, `gasGreatSpot: 0`, `gasStorms: 0.15`, `gasContrast: 0.3` |\n| `iceGiant` | Ice Giant | 25 | `gasBandCount: 7`, `gasRingsEnabled: true`, `gasTilt: 28`, `gasGreatSpot: 0.4`, `gasStorms: 0.25`, `gasContrast: 0.22` |\n| `toxic` | Toxic | 16 | `gasBandCount: 11`, `gasGreatSpot: 0.5`, `gasStorms: 0.6`, `gasContrast: 0.55` |\n| `nebular` | Nebular | 21 | `gasBandCount: 16`, `gasRingsEnabled: true`, `gasTilt: 18`, `gasGreatSpot: 0.55`, `gasStorms: 0.45`, `gasContrast: 0.5` |\n\n## Stars (`type: 'star'`)\n\n| Preset | Label | Keys changed | Highlights |\n|---|---|---|---|\n| `sun` | Sun | — (the defaults) |  |\n| `redGiant` | Red Giant | 19 | `starTemperature: 3500`, `starSpots: 0.3`, `starCoronaSize: 1`, `starPulseAmount: 0.01`, `starBrightness: 1.4` |\n| `blueGiant` | Blue Giant | 17 | `starTemperature: 22000`, `starSpots: 0`, `starCoronaSize: 1`, `starBrightness: 2.4` |\n| `whiteDwarf` | White Dwarf | 15 | `starTemperature: 12000`, `starSpots: 0`, `starCoronaSize: 0.25`, `starBrightness: 3` |\n| `ember` | Red Dwarf | 17 | `starTemperature: 3000`, `starSpots: 0.75`, `starCoronaSize: 0.35`, `starBrightness: 0.75` |\n| `eldritch` | Eldritch | 17 | `starTemperature: 7000`, `starSpots: 0.55`, `starCoronaSize: 1.2`, `starPulseAmount: 0.015`, `starBrightness: 1.8` |\n\n",wa=`# Weather

Terrestrial planets carry **regional, timed weather** on top of their cloud
layer: thunderstorm clusters, hurricanes, rain fronts and clear skies that
form, travel, rain, flash and dissipate. Weather is local — every system is a
cap on the sphere — so one hemisphere can be stormy while the other is clear.

Weather needs the cloud layer (\`cloudsEnabled\`) and \`weatherEnabled\` (both on
by default). Gas giants and stars have their own storms (\`gasStorms\`).

## What you get

| Feature | What it looks like | Driven by |
|---|---|---|
| **Thunderstorms** | Packed cumulonimbus towers with flat dark bases, rain curtains, lightning | \`type: 'storm'\`, \`stormCount\` |
| **Hurricanes** | A clear eye, a towering eyewall, central dense overcast and two spiral rain bands, spinning (counter-clockwise in the north) | \`type: 'hurricane'\`, \`hurricaneCount\` |
| **Rain fronts** | A long, flat, grey stratiform deck with steady rain | \`type: 'rain'\`, \`stormCount\` |
| **Clear skies** | High pressure dissolving the clouds under it | \`type: 'clear'\` |
| **Rain** | Grey precipitation shafts under raining clouds (slanted by the wind, evaporating as virga when light), darker heavier storm clouds, wet (darker) ground; from a camera under the clouds, falling streaks and reduced visibility | \`rainAmount\`, each system's \`rain\` |
| **Lightning** | Flashes lighting the cloud volume from inside, cloud-to-ground bolts, the ground lit around strikes; a \`lightning\` event per strike | \`lightningAmount\`, each system's \`lightning\` |

Dense convective clouds of the background climate also rain on their own
(\`rainAmount\`); lightning only comes from storm systems.

## Three sources of systems

All systems share 8 GPU slots, filled in this order:

1. **Runtime** — \`planet.weather.add()\`: scripted, timed events (not saved).
2. **Pinned** — the \`weatherSystems\` parameter: saved with the planet and the
   studio project.
3. **Procedural** — \`stormCount\` / \`hurricaneCount\`: systems that form at a
   random place, travel (tropical storms drift west, mid-latitude ones east,
   hurricanes west and poleward), and dissipate after about \`stormLifetime\`
   seconds, after which a new one forms elsewhere. Deterministic: the same
   seed and weather time give the same weather.

## Parameters

| Key | Default | Meaning |
|---|---|---|
| \`weatherEnabled\` | \`true\` | Systems, rain and lightning on / off |
| \`weatherSpeed\` | \`1\` | Rate of the weather clock (lifecycles, tracks, spin, lightning) |
| \`stormCount\` | \`2\` | Procedural thunderstorm clusters and rain fronts alive at once |
| \`hurricaneCount\` | \`1\` | Procedural hurricanes alive at once |
| \`stormSize\` | \`1\` | Size multiplier of the procedural systems |
| \`stormLifetime\` | \`120\` | Mean lifetime of a procedural system (weather seconds) |
| \`rainAmount\` | \`0.5\` | Precipitation strength |
| \`rainColor\` | \`[0.6, 0.64, 0.7]\` | Rain curtain tint (whiter for snow, darker for ash) |
| \`lightningAmount\` | \`0.5\` | Strike frequency |
| \`lightningBrightness\` | \`1\` | Flash brightness |
| \`lightningColor\` | \`[0.78, 0.84, 1]\` | Flash colour |
| \`weatherSystems\` | \`[]\` | Pinned systems (below) |

The cloud layer itself gained three shape / light controls:
\`cloudTowering\` (low flat decks to tall towering cumulonimbus),
\`cloudShear\` (upper winds lean the towers downwind) and
\`cloudSilverLining\` (forward-scattering glow toward the sun). See
[parameters.md](parameters.md). A thicker layer (\`cloudThickness\`) builds
taller towers out of more billows rather than magnifying the same clouds: the
billow size grows only with the square root of the thickness, while the
towers stay about as wide as the layer is tall.

## A system definition

\`\`\`js
{
  type: 'hurricane',        // 'storm' | 'hurricane' | 'rain' | 'clear'
  lat: 18, lon: -45,        // degrees (y = north pole; or direction: Vector3)
  radius: 10,               // degrees of arc
  intensity: 1,             // 0..1
  coverage: 1,              // how much cloud it builds (clear: removes)
  rain: 1,                  // 0..1 precipitation
  lightning: 0.5,           // 0..2 activity (x lightningAmount)
  tower: 0.85,              // 0..1 depth of the convection
  eye: 0.075,               // hurricanes: eye radius, fraction of radius
  spin: 0.12,               // hurricanes: rad / s (default: by hemisphere)
  heading: 290, speed: 0.03,// track: degrees (0 north, 90 east), degrees / s
  start: 0, duration: 0,    // lifecycle in weather seconds (0 = permanent)
  fadeIn: 0, fadeOut: 0,    // seconds
  period: 0,                // repeat every N seconds (0 = once)
}
\`\`\`

Only \`type\` is required; everything else has a per-type default. A system
grows while it fades in and shrinks while it fades out.

## Scripting

\`\`\`js
const planet = new Planet({ preset: 'ocean' });

// a storm that builds over 6 s, rages for a minute, dissipates over 10 s
const id = planet.weather.add({
  type: 'storm', lat: 12, lon: 40, radius: 5,
  duration: 76, fadeIn: 6, fadeOut: 10,
});

// let it intensify and drift north-east over 20 seconds
planet.weather.update(id, { radius: 8, lat: 20, lon: 48 }, { duration: 20 });

// a hurricane appearing 30 s from now, spinning up, moving west
planet.weather.add({ type: 'hurricane', lat: 15, lon: -30, delay: 30, heading: 280, speed: 0.04 });

// clear the sky over a spot, then let it close again
const hole = planet.weather.add({ type: 'clear', lat: 0, lon: 0, radius: 15 });
setTimeout(() => planet.weather.remove(hole, { fadeOut: 8 }), 20000);

// global changes glide too
planet.transition({ cloudCoverage: 0.75, rainAmount: 0.9 }, { duration: 30 });

// thunder
planet.addEventListener('lightning', (e) => {
  const delay = camera.position.distanceTo(e.position) / speedOfSound;
  setTimeout(() => playThunder(e.intensity), delay * 1000);
});

// gameplay: is it raining here?
const { rain, hurricane } = planet.weather.sample(localDirection);
\`\`\`

| \`planet.weather\` | |
|---|---|
| \`time\` | The weather clock (seconds). Set it to jump or replay (\`time = 0\`) |
| \`add(def)\` | Add a runtime system; returns its id. Defaults: start now, fade in 4 s, fade out 6 s, permanent |
| \`update(id, patch, { duration })\` | Change a system; numeric fields glide over \`duration\` |
| \`remove(id, { fadeOut })\` / \`clear({ fadeOut })\` | Fade out and drop |
| \`get(id)\` | A copy of a runtime definition |
| \`list()\` | Every system alive now: \`{ id, source, type, lat, lon, strength, radius, definition }\` |
| \`sample(direction)\` | \`{ rain, storm, hurricane, clear, lightning }\` from the systems at a planet-local direction |
| \`strike({ direction?, system?, intensity?, ground? })\` | Fire a lightning strike now |
| \`enabled\` | Whether weather renders on this planet now |

\`planet.transition(patch, { duration })\` glides any numeric or colour
parameter; keys that rebuild or re-bake (\`octaves\`, \`seed\`, \`cloudScale\`...)
and counts switch at once. A later \`set()\` of the same key cancels its
transition.

## Pinned systems (saved)

\`\`\`js
planet.set('weatherSystems', [
  { type: 'hurricane', lat: 16, lon: -50 },                                 // permanent
  { type: 'storm', lat: 5, lon: 20, start: 10, duration: 60, period: 180,   // every 3 minutes
    fadeIn: 10, fadeOut: 15 },
]);
\`\`\`

Pinned systems follow the weather timeline from 0, so timed and repeating
ones replay identically every time the planet loads.

## Performance

Systems are evaluated analytically in the cloud shaders: no extra textures,
no re-bakes when they move, spin or fade. With no system alive the cost is a
loop that exits at once. Inside a system the cloud pass makes one extra
noise lookup per sample. Rain shafts are only marched where the clouds above
(or the air around a low camera) actually rain, lightning is a handful of
uniforms, and impostor captures leave lightning out. To trim weather away
entirely, set \`weatherEnabled: false\` (or \`stormCount\` / \`hurricaneCount\` to
0 and \`rainAmount\` to 0 for a calm sky).

## Studio

The **Weather** tab holds the parameters above, the live weather clock (with
*Restart* to replay timed systems), **Live events** (spawn a timed storm,
hurricane, rain front or clear sky under the centre of the view, fire a
strike, fade everything out) and **Pinned systems** (saved with the project,
each with position, size, intensity, rain, lightning, spin, track and
timing).
`,xa=`# Baking and export

## \`bakePlanet()\`: static planets with standard materials

\`\`\`js
import { bakePlanet } from 'procedural-planets';

const mars = await bakePlanet(renderer, { preset: 'mars', seed: 3, radius: 1200, textureSize: 1024 });
mars.position.set(20000, 0, -5000);
scene.add(mars);
// ...
mars.dispose();   // geometries, materials, textures
\`\`\`

A baked planet is a \`THREE.Group\` of ordinary meshes:

| Body | Meshes |
|---|---|
| Terrestrial | Six displaced cube-sphere faces (\`Planet_pos_x\`, …), each with its own colour texture; optionally a translucent ocean shell (\`Planet_Ocean\`) and a fresnel atmosphere rim (\`Planet_Atmosphere\`) |
| Gas giant | A UV sphere with an equirectangular band texture, rings (\`GasPlanet_Rings\`, radial texture with alpha), an atmosphere rim; tilted by \`gasTilt\` like the live one |
| Star | A UV sphere with an equirectangular surface texture (unlit \`MeshBasicMaterial\` by default) and an additive corona glow |

The colour textures are rendered by **the same GLSL as the live planet**:
biomes, snow, bands, spots and custom star shaders all carry over. The relief
comes from the CPU mirror of the height field. The meshes use
\`MeshStandardMaterial\`, so your scene's lights, shadows, fog and tone mapping
apply as for any other object.

What doesn't carry over: volumetric clouds, the animated ocean, atmospheric
scattering, gas giant flow and star animation. A baked planet is a snapshot.

Bake an existing live planet to get exactly its look:

\`\`\`js
const live = new Planet({ preset: 'alien', seed: 9, cloudCoverage: 0.3 });
const baked = await bakePlanet(renderer, { planet: live, textureSize: 512 });
\`\`\`

Baking takes from milliseconds to a few seconds, depending on \`textureSize\`
and \`meshResolution\`. It blocks the GPU while it runs, so bake during loading.

Typical uses:
- distant planets, as the far level of a \`THREE.LOD\` (see [embedding.md](embedding.md#many-planets))
- dozens of background bodies
- mobile targets
- anything you want to export

## Export to files: \`procedural-planets/export\`

\`\`\`js
import { createPlanetArchive, downloadPlanetArchive, exportPlanetGLB } from 'procedural-planets/export';

// the studio's Export button: ZIP with planet.glb (or .obj + PNGs) and planet_preset.json
await downloadPlanetArchive(renderer, planet, { format: 'glb', textureSize: 2048, water: true });

// or keep the bytes
const { blob, filename, files } = await createPlanetArchive(renderer, planet);
const glb = await exportPlanetGLB(renderer, planet, { meshResolution: 256 });   // Uint8Array
\`\`\`

The \`planet_preset.json\` in the archive holds the full parameters, and loads
back with \`Planet.fromJSON()\` (see [studio-interop.md](studio-interop.md)).

## Painted terrain

All terrestrial baking/export paths evaluate **procedural/node base + painted
height offset**. \`bakePlanet()\`, \`exportPlanetGLB()\` and \`createPlanetArchive()\`
preserve paint when they freeze a runtime snapshot. GLB vertices contain the
final displaced geometry; their baked color textures use the same material
weights, planet palette and paint gradients as the live terrestrial shader.
The ZIP's \`planet_preset.json\` also contains the versioned runtime \`paint\` field.

Paint Mode interactions/cursor/UI are not exported. Export mesh resolution still
controls how much fine sculpted detail is represented, so raise
\`meshResolution\` for narrow features. Ocean and atmosphere retain their existing
export options. Paint never changes their configuration.
`,ka=`# Addons

Some features are **addons**: they are not part of the initial download and
cost nothing until a planet needs them. The core fetches them on its own
with a dynamic \`import()\`; the browser caches the chunk like any other script.

| Addon | What it adds | When it loads |
| --- | --- | --- |
| \`trees\` | Forest rendering: full trees near the camera, impostors farther out, tree shadows (~23 KB gzipped, plus ~0.3 s of model and texture generation, done in short slices) | The first time the camera nears a terrestrial planet with \`treesEnabled\` (within 4x the tree draw distance) |

The terrain's forest-floor shading is in the core, so a planet with trees
looks the same from orbit before and after the addon arrives.

## Loading ahead of time

\`\`\`js
// all addons this planet's params ask for, now
await planet.loadAddons();

// or one addon by name
import { loadAddon } from 'procedural-planets';
await loadAddon('trees');
\`\`\`

## Bundling an addon eagerly

To ship an addon in your main bundle instead of a separate chunk:

\`\`\`js
import { registerAddon } from 'procedural-planets';
import { TreesAddon } from 'procedural-planets/addons/trees';

registerAddon(TreesAddon);
\`\`\`

## Switching an addon off

\`\`\`js
import { setAddonEnabled } from 'procedural-planets';

setAddonEnabled('trees', false);   // never fetched; planets draw no trees
setAddonEnabled('trees', true);    // back on (fetched again when needed)
\`\`\`

Switching an addon off does not change any planet's params: a planet saved
with \`treesEnabled: true\` still has its trees when the addon is back on.

## Loading state (for a UI)

\`\`\`js
import { addonStatus, onAddonChange } from 'procedural-planets';

addonStatus('trees');   // 'idle' | 'loading' | 'ready' | 'error'
const off = onAddonChange((name, status) => console.log(name, status));
\`\`\`

\`loadAddon\` shares one promise per addon, and a failed load can be retried
by calling it again.
`,Sa=`# Studio interop

The studio (this repository's app, \`npm run dev\`) is a visual editor for the
same \`Planet\` parameters. There are three ways to take a planet from the
studio into your code.

## 1. "Use in code" (Export panel)

The Export panel's **Use in code** section shows, and copies, the current
body as a constructor call. Procedural terrain lists the parameters that differ
from the defaults. A planet containing a node graph uses a complete
\`Planet.fromJSON()\` snapshot, preserving numeric precision and its applied graph:

\`\`\`js
import { Planet, PlanetRenderer } from 'procedural-planets';

const planet = new Planet({
  type: 'gas',
  seed: 3141592,
  gasBandCount: 24,
  gasRingsEnabled: true,
  gasRingColor: [0.86, 0.8, 0.69],
});
scene.add(planet);
\`\`\`

## 2. The exported preset JSON

**Export** writes a ZIP containing \`planet_preset.json\` (\`star_preset.json\`
for stars, which includes any custom star shader). Load it with:

\`\`\`js
import presetJson from './planet_preset.json';
const planet = Planet.fromJSON(presetJson, { lightSource: sun });
\`\`\`

## 3. Saved projects

Studio projects live in the browser (IndexedDB). A project object, or just
its complete document loads the same way:

\`\`\`js
const planet = Planet.fromJSON(project);
\`\`\`

Parameter sets saved by older studio versions are migrated automatically. The
shape is kept, and the look keys are upgraded to the current render model.

## Round trip

\`planet.serialize()\` returns the same \`{ app, version: 2, mode, params, terrain }\` shape
as the studio export. You can store it, send it, and restore it with
\`Planet.fromJSON()\`.

## Height node graphs

Terrain source and body type are separate. \`params.mode\` selects Planet, Gas or
Star; \`terrain.mode\` selects \`procedural\`, \`nodes\` or \`simulated\`. Switching body type retains
the terrestrial graph. Nodes evaluate a height field on normalized local sphere
directions; the final height is clamped to \`[0, 1]\` and the surface radius is
\`radius + height * heightScale\`.

\`\`\`js
import { Planet, createRecipe, validateGraph } from 'procedural-planets';

const graph = createRecipe('two-noises');
const result = validateGraph(graph);
if (!result.valid) throw new Error(result.diagnostics[0].message);
const planet = new Planet({ seed: 42, terrain: { mode: 'nodes', graph } });

// Supply the renderer to validate shader compilation before changing the planet.
const applied = await planet.setTerrainGraph(createRecipe('noise-remap'), { renderer });
if (!applied.ok) console.error(applied.diagnostics);
\`\`\`

Other recipes are \`current\` (a faithful copy of classic terrain parameters),
\`noise-remap\`, and \`two-noises\`. Available node types are \`currentTerrain\`,
\`noise3d\`, \`constant\`, \`mix\`, \`remap\`, and \`heightOutput\`. The graph is plain JSON:
\`{ format: 'procedural-planets-height-graph', version: 1, nodes, edges, outputId }\`.
Nodes contain \`id\`, \`type\`, \`params\`; connections contain \`id\`, \`source\`,
\`sourcePort\`, \`target\`, \`targetPort\`. The public library has no React Flow dependency.

Studio schema version 2 adds \`terrain\` and \`editor\` beside \`params\`. \`terrain.graph\`
is the last applied, validated graph. \`editor.draftGraph\` may contain incomplete
connections; positions, presentation names, groups and viewport also live in
\`editor\`. Saving and reopening retains both states, and the runtime ignores the
editor. Invalid or unsupported imported data remains available for recovery.
Old projects migrate to procedural terrain without changing their parameter values.

Runtime JSON, mesh bakes, ZIP archives and GLB exports use the applied state only.
Export jobs capture a coherent snapshot before asynchronous packaging, so editing
the live planet during an export does not alter its mesh or preset. ZIP presets
include the complete terrain configuration; editor drafts are excluded. Cloud
projects retain both applied graphs and drafts within the existing 1 MB limit.

The [standalone example](../examples/node-graph.html) demonstrates construction,
serialization and switching between procedural and node terrain through the public API.

## Simulated terrain

A planet in the studio's **Simulated** terrain mode stores the settings of
its simulation in \`terrain.simulation\` (\`{ ...settings, key }\`). Its maps are
megabytes, not parameters: they are kept on the device, not in the project or
the preset JSON. The download button of the Simulation section saves them as
a \`.ppsim\` file, which the package loads as is:

\`\`\`js
import { Planet, SIM_SEA_LEVEL } from 'procedural-planets';

const maps = await (await fetch('planet.ppsim')).arrayBuffer();
const planet = new Planet({ seaLevel: SIM_SEA_LEVEL, terrain: { mode: 'simulated' }, simulation: maps });
\`\`\`

**Use in code** writes this loading code with the planet's snapshot. Without
the file, \`simulatePlanet(terrain.simulation)\` computes the same maps again.
See [simulated terrain](simulation.md).

## Paint authoring

The terrestrial authoring stack is **Procedural / Node Terrain → Paint Layer →
Final Planet Surface**. Nodes never contain paint edits, and changing the base
retains the separate signed height field and material influences.

Press **P**, or choose **Paint** in the Studio tool rail. The viewport stays live:
left drag paints, right drag orbits, the wheel zooms, and Shift + wheel changes
the brush radius. Esc/P closes Paint Mode while keeping all layers active.
Ctrl/Cmd + Z undoes one complete stroke; Ctrl/Cmd + Shift + Z redoes it.
Brush settings are transient and do not create document history entries.

Sculpt raises/lowers radial elevation. Smooth averages surrounding **final**
elevations and writes only a compensating paint offset. Flatten targets
\`planet radius + elevation\`; **Pick current height** samples the next clicked
surface. Material paint blends existing Coast/seabed, Sand/desert,
Grass/vegetation, Rock and Snow/ice colors. Painting a seabed material does not
remove the planet's ocean shell. Erase progressively removes both painted height
and material influences. **Clear Painted Layers** confirms before clearing just
paint and is undoable.

Round, Ellipse, Organic, Scatter and Ribbon brushes share size, strength, falloff,
spacing, and (for Ellipse/Ribbon) rotation. Size is a geodesic radius in planet-local
units, with a minimum based on the field resolution. All brushes use normalized
sphere directions and a local tangent frame, including pole/cube-edge crossings.
The outline follows actual displaced terrain.

Editable documents and runtime presets now preserve \`paint\` separately from
\`editor\`. Autosave, project switching, browser reload, \`.ppplanet\` import/export,
cloud project JSON, \`Planet.fromJSON()\`, and clones retain the exact Float32 field.
Sparse compressed tiles avoid giant pixel JSON arrays and redundant pointer
samples. The cloud API's existing **1 MB project limit** still applies: heavily
painted complex fields can reach it; editable local files have no such API limit.
Undo keeps compressed snapshots only at stable action boundaries.

Studio uses 256 quads per cube face. Detail is limited by that sampling resolution
and by viewport/export mesh LOD. GPU uploads affect dirty faces only, at most
once per frame. Terrain displacement already evaluates the field in each LOD
chunk, so painting does not regenerate atmosphere, clouds, ocean or shaders.
`,Pa="# Simulated terrain\n\nA third source for a terrestrial planet's relief, next to the noise terrain\n(`procedural`) and the node graph (`nodes`): a **simulation** of the planet's\nhistory. Tectonic plates drift, collide and rift for hundreds of millions of\nyears; rivers then carve the relief; winds and rain set the climate and the\nbiomes. The simulation is slow (seconds) and runs once. Its result is a set\nof maps, the **bake**: a planet drawn from a bake loads as fast as any other.\nEvery function and type is listed in the\n[API reference](api.md#simulated-terrain).\n\n```js\nimport { Planet, simulatePlanet, SIM_SEA_LEVEL } from 'procedural-planets';\n\nconst { bake, encoded } = await simulatePlanet({ seed: 42, plates: 12, duration: 600 });\n\nconst planet = new Planet({\n  seaLevel: SIM_SEA_LEVEL,\n  terrain: { mode: 'simulated' },\n  simulation: bake,\n});\nscene.add(planet);\n\n// later: store `encoded` (a Uint8Array, about 1 MB) and skip the simulation\nconst again = new Planet({ seaLevel: SIM_SEA_LEVEL, terrain: { mode: 'simulated' }, simulation: encoded });\n```\n\n## Settings\n\n| Key | Default | Range | Meaning |\n|---|---|---|---|\n| `seed` | `1337` | integer | Everything derives from it: equal settings give the same planet. |\n| `plates` | `12` | 4 – 24 | Tectonic plates at the start. Plates merge and rift along the way. |\n| `duration` | `600` | 50 – 3000 | Simulated time, in million years. |\n| `land` | `0.3` | 0.08 – 0.7 | Share of the surface above the sea (the sea level follows the crust). |\n| `plateSpeed` | `1` | 0.3 – 2.5 | 1 = Earth's plates, a few centimetres a year. |\n| `erosion` | `1` | 0 – 2.5 | How hard rivers and weather wear the relief down. |\n| `temperature` | `0` | −25 – 25 | Global offset, degrees C (Earth = 0). |\n| `rainfall` | `1` | 0.2 – 2.5 | 1 = Earth's mean precipitation. |\n| `quality` | `'standard'` | `draft`, `standard`, `high` | Resolution of the plates and of the maps (512×256, 1024×512, 2048×1024). |\n\n`normalizeSimSettings(input)` completes and clamps a settings object;\n`simulationKey(input)` is the identity of its result (use it as a cache key).\n\n## What is simulated\n\n1. **Plates.** Rigid plates carry their crust around the sphere. Where they\n   part, new ocean floor forms and sinks as it ages (mid-ocean ridges, abyssal\n   plains). Where they meet, ocean floor dives under the other plate: a\n   trench, and a volcanic arc or a cordillera above it. Continents are too\n   light to sink: they collide into high ranges, then weld into one plate.\n   Large continents eventually rift apart. Hotspots leave island chains.\n2. **Relief.** The crust is refined to the maps' resolution, then rivers cut\n   it: rain is routed downhill to the sea (lakes fill and overflow) and the\n   stream power law carves valleys, while the crust keeps rising.\n3. **Climate.** Temperature from the latitude, the altitude and the distance\n   to the sea; three wind belts per hemisphere carry moisture from warm seas\n   inland; windward slopes get the rain, their lee a rain shadow.\n4. **Biomes** follow from temperature and rain: the surface shader reads the\n   simulated climate instead of deriving one from the latitude, so deserts,\n   forests, ice sheets and tree cover land where the simulation put them.\n\n## Running a simulation\n\n`simulatePlanet(settings, options)` runs on the calling thread in short\nslices, so the page stays responsive:\n\n```js\nconst controller = new AbortController();\nconst result = await simulatePlanet(settings, {\n  onProgress: ({ phase, progress, t }) => bar.value = progress,   // t: million years\n  onFrame: (frame) => planet.setSimulation(frame),                // watch the planet form\n  signal: controller.signal,                                      // resolves null when aborted\n});\nif (result) planet.setSimulation(result.bake);\n```\n\nFor no main-thread cost at all, drain the generator in a Web Worker. The\n`procedural-planets/simulation` entry point holds the simulation alone (no\nthree.js, no engine, no DOM), so the worker stays small; it also runs in\nNode.js, to simulate planets ahead of time:\n\n```js\n// worker.js\nimport { runSimulation } from 'procedural-planets/simulation';\nonmessage = ({ data }) => {\n  for (const event of runSimulation(data)) postMessage(event);\n};\n```\n\nEvents are `{ type: 'progress', phase, progress, t }`, `{ type: 'frame',\nframe }` (the keyframes of the timeline, at the plate grid's resolution) and\nfinally `{ type: 'done', bake, encoded, events }`.\n\n## Frames and bakes\n\nA frame is a set of latitude / longitude maps (row 0 at the south pole,\ncolumn 0 at longitude −180°):\n\n| Field | Type | Content |\n|---|---|---|\n| `elevation` | `Int16Array` | km × 2000, sea level at 0 |\n| `ruggedness` | `Uint8Array` | how folded the crust is (scales the relief below the maps' resolution) |\n| `climate` | `Uint8Array` RGBA | sea-level temperature, moisture index, continentality, river strength |\n| `precip` | `Uint8Array` | precipitation, square-root coded |\n| `plates`, `boundaries` | `Uint8Array` | plate id; 0 none, 1 convergent, 2 divergent, 3 transform |\n| `rivers` | `Float32Array` | bakes only: the river network, 8 values per reach (see below) |\n| `stats` | object | `land`, `ice`, `peak`, `deep`, `meanTemp`, `landRain`, `plates` |\n\nThe bake is the last frame at full resolution, with `key`, `settings` and\n`events` (collisions, rifts). `encodeSimBake(bake)` compresses it to one\n`Uint8Array`; `decodeSimBake(bytes)` restores it. `frameBiomes(frame)` gives\na biome id per texel (an index into `SIM_BIOMES`).\n\nThe rivers of a bake are curves, not texels: every cell that gathers enough\nwater gives one reach, a quadratic Bézier on the sphere (longitude and\nlatitude in radians of its upstream end, of its control point and of its\ndownstream end, then its strength from 0 to 1 at both ends). Reaches meet end\nto end with the same tangent, so a river is one smooth line.\n`riverSegments(bake.rivers)` flattens them into straight pieces in degrees,\nfor a map or your own geometry.\n\n## On the planet\n\n- `planet.setSimulation(data)` takes a bake, its encoded bytes, a keyframe or\n  `null`. Maps are swapped in place: no shader is recompiled, so keyframes\n  can be played back as an animation.\n- `terrain: { mode: 'simulated', simulation: { ...settings, key } }` records\n  where the maps came from. The maps themselves are **not** part of\n  `planet.serialize()`: keep the encoded bake next to the JSON, or simulate\n  again from the settings.\n- Rivers are drawn as water: a ribbon that follows the curves exactly at any\n  zoom, with shoals along the banks, sun glint, a bed cut into the relief,\n  small meanders and no trees in the stream. `riverWidth` scales them\n  (1 = to the simulation's scale, 0 = no rivers).\n- `biomeNatural` (0 – 1) grades the biome colours into one another, thins the\n  vegetation with drought and altitude, varies the deserts and drops the\n  foam line around distant coasts. The studio turns it on with the simulated\n  mode.\n- Set `seaLevel` to `SIM_SEA_LEVEL` (0.4): the maps place the sea there.\n  The relief is to scale (15 km per unit of height): a `waterClarity` around\n  0.02 keeps continental shelves from showing through.\n- `octaves`, `persistence` and `lacunarity` shape the relief finer than the\n  maps (a ridged fractal, strong on folded crust, faint on plains). The\n  noise parameters of the procedural terrain are not used.\n- Everything else works as on any planet: water, clouds, atmosphere, trees,\n  paint layers, `bakePlanet`, the surface walk.\n\n## Saving and loading\n\nA simulated planet is two things: its JSON (parameters, and the simulation's\nsettings in `terrain.simulation`) and its maps. Store the maps as a file\nnext to the JSON. The studio does the same: the download button of\n**Terrain → Simulated** saves them as a `.ppsim` file, the bytes\n`encodeSimBake()` gives and `setSimulation()` takes.\n\n```js\nimport { Planet, encodeSimBake, simulatePlanet } from 'procedural-planets';\n\n// save: the planet's JSON and, next to it, its maps\nconst json = JSON.stringify(planet.serialize());\nconst bytes = encodeSimBake(planet.simulation);\n\n// load\nconst maps = await (await fetch('planet.ppsim')).arrayBuffer();\nconst restored = Planet.fromJSON(json, { simulation: maps });\n\n// no maps at hand: the settings give the same planet again\nconst { bake } = await simulatePlanet(restored.terrain.simulation);\nrestored.setSimulation(bake);\n```\n\nA planet in `simulated` mode without maps is drawn as an empty ocean world\nuntil `setSimulation()` is called.\n\n## Limits\n\n- The result depends on floating-point details of the JavaScript engine's\n  math functions: the same settings can give a different planet in another\n  browser. Ship the encoded bake when the exact planet matters.\n- The climate is a mean annual one: no seasons, no ocean currents.\n- Clouds and weather systems are not driven by the simulated climate.\n",Ra=`# Premiers pas

## Prérequis

- **three.js ≥ 0.160** en dépendance pair. Le package utilise votre copie de three : il n’y a jamais de seconde instance.
- **WebGL2.** Tous les navigateurs actuels le prennent en charge. \`PlanetRenderer\` lève une erreur sur un contexte WebGL1.
- **Un environnement de modules ES**, avec un bundler (Vite, webpack, esbuild…) ou une import map.
- **TypeScript (facultatif) :** les déclarations sont fournies avec le package. Ajoutez \`@types/three\` pour les types de three.

\`\`\`sh
npm install procedural-planets three
\`\`\`

Sans bundler, utilisez une import map :

\`\`\`html
<script type="importmap">
{ "imports": {
  "three": "https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js",
  "three/examples/jsm/": "https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/",
  "fflate": "https://cdn.jsdelivr.net/npm/fflate@0.8.3/esm/browser.js",
  "procedural-planets": "https://cdn.jsdelivr.net/npm/procedural-planets/dist/lib/procedural-planets.js",
  "procedural-planets/export": "https://cdn.jsdelivr.net/npm/procedural-planets/dist/lib/export.js"
} }
<\/script>
\`\`\`

## Trois façons de l’utiliser

| | Ce que vous obtenez | Coût | À utiliser pour |
|---|---|---|---|
| **\`Planet\` + \`PlanetRenderer\`** | Le rendu complet en direct (terrain LOD, océan, nuages volumétriques, diffusion atmosphérique, écoulement des géantes gazeuses, couronne stellaire), composé dans *votre* image avec une occultation correcte | Quelques passes GPU par planète visible | Planètes principales, tout ce dont la caméra s’approche |
| **\`PlanetViewer\`** | Un canvas prêt à l’emploi avec une caméra, des contrôles d’orbite, un champ d’étoiles et une planète | Identique | Une planète sur une page web, des aperçus, des configurateurs |
| **\`bakePlanet()\`** | De simples \`THREE.Mesh\` avec textures pré-calculées et \`MeshStandardMaterial\`, éclairés par vos lumières | Pré-calculé une fois, puis un appel de dessin normal | Planètes lointaines, nombreuses planètes, mobile, export glTF |

Les deux premières partagent le même objet \`Planet\` et les mêmes paramètres. La
version pré-calculée les utilise aussi : pré-calculez n’importe quelle \`Planet\`,
ou passez les mêmes options.

## Votre première planète dans une scène existante

\`\`\`js
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Planet, PlanetRenderer } from 'procedural-planets';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 1, 1e6);
camera.position.set(0, 1200, 6000);
const controls = new OrbitControls(camera, renderer.domElement);

// 1. créer une planète. Toute option autre que type / preset / lightSource /
//    params / starShader est un paramètre (voir parameters.md).
const planet = new Planet({ preset: 'terran', seed: 1234, radius: 2000 });
scene.add(planet);

// 2. un PlanetRenderer par WebGLRenderer
const planets = new PlanetRenderer(renderer);

// facultatif : compiler les (gros) shaders à l'avance plutôt qu'à la première image
await planets.compile(planet, camera);

renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);   // 3. votre scène...
  planets.render(scene, camera);    // 4. ...puis les planètes par-dessus
});
\`\`\`

C’est toute l’intégration : \`planets.render()\` trouve chaque \`Planet\` visible de
la scène, écarte celles hors de l’écran et compose les autres par-dessus ce que
\`renderer.render()\` a dessiné. Le test de profondeur se fait contre votre
tampon de profondeur, et la surface des planètes y est écrite.

## Créer des planètes

\`\`\`js
new Planet();                                    // valeurs par défaut terran
new Planet({ preset: 'mars' });                  // le type d'astre vient du préréglage
new Planet({ type: 'gas', preset: 'ringed' });   // type explicite (doit correspondre au préréglage)
new Planet({ type: 'star', starTemperature: 3500, radius: 4000 });
new Planet({ preset: 'desert', seed: 7, seaLevel: 0.25, colSand: '#e8c896' });
new Planet({ params: savedParams });             // un objet de paramètres complet
\`\`\`

- **Types** : \`'terrestrial'\` (par défaut), \`'gas'\`, \`'star'\`.
- **Préréglages** : voir [presets.md](../presets.md), ou appelez \`listPresets()\` à l’exécution.
- **Graine** : n’importe quel entier. La même graine et les mêmes paramètres donnent toujours la même planète.
- **Couleurs** : en sRGB, sous forme \`[r, g, b]\` entre 0 et 1, \`'#rrggbb'\`, \`0xrrggbb\` ou \`THREE.Color\`.
- **Les clés inconnues et les valeurs du mauvais type** sont ignorées avec un avertissement dans la console, jamais utilisées en silence.

## Modifier une planète

\`\`\`js
planet.set({ cloudCoverage: 0.7, atmoStrength: 1.3 });   // en direct, à l'image suivante
planet.set('radius', 3500);
planet.get('seaLevel');
planet.applyPreset('ice');          // change d'apparence (et de type, pour un préréglage gazeux / stellaire)
planet.randomizeSeed();
\`\`\`

Presque tous les paramètres sont des uniforms : en changer un ne coûte rien. Les
trois clés *structurelles* (\`octaves\`, \`chunkRes\`, \`maxDepth\`) reconstruisent
plutôt le monde LOD du terrain.

### Nuages V2

\`cloudModel: 'v2'\` remplace le rendu classique des nuages par des cumulus en
volutes guidés par une carte météo : cellules en chou-fleur aux sommets en
dôme, bases plates et bords érodés, éclairées par une approximation de la
diffusion multiple. La météo de la planète (couverture, fronts, orages,
ouragans, pluie, éclairs) décide toujours où le ciel est nuageux ; V2 donne
leur forme aux nuages, et leurs ombres au sol leur correspondent.
\`cloudCellSize\` règle la taille des cellules et des formations,
\`cloudDetailScale\` celle des volutes.

\`\`\`js
planet.set({ cloudModel: 'v2', cloudCoverage: 0.55, cloudCellSize: 1.5 });
\`\`\`

V2 précalcule deux petits volumes de bruit 3D (environ 19 Mo de mémoire GPU,
partagés par toutes les planètes V2) à la première utilisation, et sa passe
de nuages coûte environ 1,3 à 3 fois la passe classique à \`cloudQuality\` égal.

### Érosion et biomes terrestres

\`erosion\` creuse un réseau de drainage dans les pentes : des chenaux qui
descendent, plus nombreux et plus profonds sur les terrains raides, les
petites ravines se ramifiant pour rejoindre les plus grandes ; les chenaux
sont plus sombres et plus humides que les arêtes usées qui les séparent. Elle
ne change que l'ombrage (normales et albédo), apparaît à mesure que la
caméra s'approche et laisse le plat intact, ce qui garde un coût faible.
\`erosion: 0\` la désactive.

Les chaînes de montagnes ne sont en crêtes qu'à leurs grandes échelles
(crêtes principales et contreforts, légèrement arrondis) et rugueuses aux
plus fines, et ne suivent qu'une partie de la déformation des continents :
ni plis en croissant ni longues stries parallèles de près. La roche nue
prend des arêtes vives.

\`biomeVariety\` ajoute les biomes régionaux de la Terre à la grille
température x humidité : forêt pluviale tempérée (fraîche, très humide),
désert de roche rouge (hautes terres chaudes et sèches), lacs salés (les
basses terres intérieures les plus sèches et les plus plates), zones humides
(terrain humide et plat au bord de la mer) et prairies alpines (au-dessus de
la limite des arbres). Leurs couleurs sont \`bioRainforest\`, \`bioRockDesert\`,
\`bioSaltFlat\`, \`bioWetland\` et \`bioAlpine\` ; les préréglages stylisés
définissent les leurs.

\`\`\`js
planet.set({ erosion: 0.7, biomeVariety: 1 });
\`\`\`

### Arbres et échelle

Les planètes telluriques se couvrent de forêts là où leur climat le permet :
feuillus dans les régions tempérées, bois tropicaux là où il fait chaud et
humide, conifères dans le froid et en montant vers la limite des arbres,
palmiers le long des côtes chaudes. Les arbres sont placés sur le GPU à partir
de la hauteur et du climat du terrain lui-même : ils suivent chaque édition,
graphe de nœuds et relief peint. Les arbres complets sont dessinés près de la
caméra ; plus loin, ils deviennent des imposteurs (images précalculées des
mêmes arbres sous 64 directions) qui s'éclaircissent avec la distance, et le
sol sous la forêt prend la couleur de la canopée pour que la forêt continue
jusqu'à l'horizon. Les imposteurs sont dessinés à leur profondeur précalculée,
les houppiers voisins s'interpénètrent donc comme des volumes, et les arbres
projettent l'ombre du soleil (deux cartes d'ombres autour de la caméra) sur le
sol et les uns sur les autres. Seules les tuiles visibles sont dessinées, et une caméra
immobile ne coûte presque rien au processeur.

\`\`\`js
planet.set({ treeDensity: 1, treeHeight: 25, treeDistance: 6000 });
planet.set({ treesEnabled: false });   // planète sans arbres
\`\`\`

Les arbres sont un [addon](../addons.md) : leur code et leurs modèles sont
téléchargés la première fois que la caméra approche d’une planète avec des
arbres (\`await planet.loadAddons()\` les charge à l’avance).

\`unitScale\` est la taille d'une unité du monde en mètres (100 par défaut : une
planète de 2000 unités mesure 200 km de rayon avec 8 km de relief). Elle
dimensionne les arbres (\`treeHeight\` et \`treeDistance\` sont en mètres), le
ressac et les caustiques en eau peu profonde, et la marche en surface, à
hauteur d'yeux (1,7 m) et à 6 m/s. Les couleurs du feuillage sont
\`colTreeLeaf\`, \`colTreeTropical\`, \`colTreeConifer\`, \`colTreePalm\` et
\`colTreeBark\`.

## Éclairage

Une planète est éclairée par un seul soleil. Réglez sa direction avec \`lightSource\` :

\`\`\`js
earth.lightSource = sun;                           // une étoile Planet, une lumière THREE, tout Object3D
earth.lightSource = new THREE.Vector3(1, 0.2, 0);  // une direction en espace monde vers le soleil
earth.lightSource = null;                          // utilise les paramètres sunAzimuth / sunElevation (repère local de la planète)
\`\`\`

Pour une \`DirectionalLight\` ou une \`SpotLight\`, la direction va de la cible vers
la position, comme dans three. Pour tout autre objet, elle va de la planète vers
l’objet.

## Temps

Par défaut, \`PlanetRenderer\` avance l’horloge de chaque planète du temps réel
écoulé entre deux images. Cette horloge anime les vagues, la dérive des nuages,
l’écoulement des géantes gazeuses et la surface des étoiles. Pour une
chronologie déterministe :

\`\`\`js
const planets = new PlanetRenderer(renderer, { autoUpdate: false });
planets.render(scene, camera, { delta: 1 / 60 });   // pas explicite
planet.time = 12.5;                                  // ou réglez directement les horloges
\`\`\`

## Étapes suivantes

- [Guide d’intégration](embedding.md) : ordre de rendu, transparence, post-traitement, échelle, nombreuses planètes, performances.
- [Référence de l’API](api.md)
- [Exemples](../../examples/) : lancez \`npm run dev\` dans le dépôt et ouvrez \`/examples/\`.
`,ja=`# Guide d’intégration

Comment les planètes en direct s’insèrent dans un rendu three.js existant, et
les réglages qui comptent une fois que c’est fait.

## Fonctionnement

Une \`Planet\` est un \`Object3D\` sans géométrie propre : \`renderer.render()\` ne
dessine rien pour elle. Quand vous appelez \`planetRenderer.render(scene, camera)\`,
le moteur de rendu procède ainsi :

1. Il rassemble les \`Planet\` visibles sous \`scene\` (une arborescence, une seule planète ou un tableau).
2. Il élimine celles qui sortent du champ de vision d’après leur sphère englobante, qui couvre l’atmosphère, les anneaux ou la couronne.
3. Il trie les autres de la plus lointaine à la plus proche.
4. Pour chaque planète :
   1. Il construit une **caméra relais dans le repère local de la planète** (\`planet.matrixWorld⁻¹ · camera.matrixWorld\`). Ses plans proche et lointain sont réajustés autour de la planète, ce qui lui donne sa précision de profondeur indépendamment des réglages de votre caméra.
   2. Il exécute les passes propres à la planète : surface HDR et profondeur, puis le raymarching des nuages volumétriques, puis la composition de l’océan, de l’atmosphère et du tone mapping. Les passes sont **limitées (scissor)** au rectangle de la planète à l’écran.
   3. Il fusionne le résultat sur votre cible en alpha prémultiplié, avec un **test de profondeur** contre votre tampon de profondeur.
   4. Il écrit la surface solide de la planète dans votre tampon de profondeur.

Comme chaque planète est rendue dans son propre repère local, vous pouvez la
déplacer, la faire pivoter, la mettre à l’échelle uniformément et l’imbriquer
comme n’importe quel objet. Les shaders gardent aussi toute leur précision loin
de l’origine du monde.

## Ordre de rendu

\`\`\`js
renderer.render(scene, camera);    // 1. votre géométrie opaque (remplit le tampon de profondeur)
planets.render(scene, camera);     // 2. les planètes : masquées par votre géométrie, elles couvrent ce qui est derrière elles
\`\`\`

Les **objets transparents** comme les particules, sprites, vitres ou halos
doivent être dessinés **après** les planètes, pour se fondre par-dessus. Une
solution consiste à les placer sur un autre calque :

\`\`\`js
renderer.autoClear = false;
renderer.clear();
camera.layers.set(0);  renderer.render(scene, camera);   // opaque
planets.render(scene, camera);
camera.layers.set(1);  renderer.render(scene, camera);   // les objets transparents vivent sur le calque 1
\`\`\`

### Ce que fait (et ne fait pas) le test de profondeur

- **Votre géométrie placée devant une planète la masque.** Un vaisseau qui passe devant le globe fonctionne, tout comme une lune derrière les anneaux.
- **Une planète masque votre géométrie située derrière elle**, et la profondeur de sa surface est écrite pour tout ce qui est dessiné ensuite.
- **Les bords translucides** (le liseré de l’atmosphère, les espaces entre les anneaux, la couronne) se fondent sur votre géométrie située derrière eux. Ils n’occultent jamais ce qui est dessiné ensuite.
- Vos objets ne sont **pas voilés** par l’atmosphère d’une planète, et ils ne projettent aucune ombre sur les planètes (ni n’en reçoivent). Une planète en direct est éclairée par sa \`lightSource\`, pas par les lumières three. Le brouillard de la scène ne s’applique pas aux planètes.
- Avec la caméra **à l’intérieur** de l’atmosphère d’une planète, le ciel ne remplit que les pixels où votre tampon de profondeur est vide : vos objets proches restent nets.
- Un **tampon de profondeur logarithmique** (\`new WebGLRenderer({ logarithmicDepthBuffer: true })\`) est pris en charge.

## Couleur de sortie et tone mapping

\`PlanetRenderer({ output })\` contrôle ce qu’écrivent les planètes :

| \`output\` | Ce qui est écrit | À utiliser quand |
|---|---|---|
| \`'auto'\` (par défaut) | \`'display'\` pour le canvas et les cibles de rendu sRGB, \`'linear'\` pour les cibles linéaires | Presque toujours |
| \`'display'\` | sRGB avec tone mapping (ACES), comme le studio | Vous rendez dans le canvas ou dans une cible sRGB |
| \`'linear'\` | **HDR linéaire** prémultiplié | Vous rendez dans une cible HDR et appliquez le tone mapping ensuite (EffectComposer + OutputPass) |

Avec \`'display'\`, le \`toneMapping\` de votre renderer ne s’applique pas aux
planètes, puisqu’elles ont déjà leur tone mapping. Utilisez le paramètre
\`exposure\` pour les équilibrer avec le reste de la scène.

Les cibles de rendu dont \`texture.colorSpace\` vaut \`THREE.SRGBColorSpace\` sont
encodées par le GPU à l’écriture. En mode \`'display'\`, les planètes y écrivent
des valeurs *linéaires* après tone mapping, comme les matériaux de three : le
résultat correspond à un rendu dans le canvas.

## EffectComposer

\`\`\`js
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { PlanetPass } from 'procedural-planets';

renderer.toneMapping = THREE.ACESFilmicToneMapping;
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new PlanetPass(scene, camera));  // juste après la RenderPass
composer.addPass(new UnrealBloomPass(/* ... */)); // les effets facultatifs voient aussi les planètes
composer.addPass(new OutputPass());               // tone mapping + sRGB pour tout
\`\`\`

\`PlanetPass\` compose sur le tampon de lecture du composer. Elle conserve la
profondeur de la RenderPass, n’échange pas les tampons et utilise
\`output: 'linear'\` par défaut. Ne la placez jamais en dernière passe. Voir
[\`examples/composer.html\`](../../examples/composer.html).

## Rendre dans votre propre cible de rendu

\`\`\`js
planets.render(scene, camera, { target: myRenderTarget });
\`\`\`

La cible doit avoir un tampon de profondeur (c’est le cas par défaut pour
\`WebGLRenderTarget\`) qui contient déjà la profondeur de votre scène. Les tampons
internes suivent la taille de la cible. Sans \`target\`, c’est la cible de rendu
courante du renderer qui est utilisée.

Avec \`output: 'auto'\`, une cible linéaire (le \`NoColorSpace\` par défaut, et les
cibles HalfFloat) reçoit du HDR linéaire, prêt pour votre propre tone mapping.
Une cible sRGB (\`rt.texture.colorSpace = THREE.SRGBColorSpace\`) reçoit le rendu
d’affichage.

## Arrière-plan : transparent ou étoilé

\`new PlanetRenderer(renderer, { background: 'stars' })\` confie l’image à la
planète **la plus lointaine**. Elle est dessinée opaque, sur un champ d’étoiles
procédural et un disque solaire, comme le font le studio et \`PlanetViewer\`. Les
autres planètes se composent toujours par-dessus. Utilisez ce mode quand les
planètes *sont* la scène, par exemple en arrière-plan d’un menu.

## Unités, échelle et précision

- **\`radius\`** (2000 par défaut) et **\`heightScale\`** (80 par défaut) sont exprimés dans les unités locales de la planète. À l’échelle 1, ce sont vos unités monde. L’atmosphère, les nuages et la taille des vagues suivent l’échelle de la planète.
- **L’échelle de l’objet** doit être uniforme : \`planet.scale.setScalar(s)\`. Une échelle non uniforme n’est pas prise en charge.
- **Les plans proche et lointain de la caméra** n’affectent pas la qualité des planètes, qui réajustent les leurs. Seules les valeurs de profondeur écrites dans votre tampon utilisent la projection de votre caméra. Une planète au-delà du plan lointain de votre caméra est quand même dessinée, derrière tout le reste.
- **Précision** : chaque planète est rendue relativement à elle-même, donc une planète placée à 10⁶ unités de l’origine a le même aspect qu’une planète à l’origine.

## Nombreuses planètes

- Les planètes partagent les cibles GPU du renderer. Chaque planète **visible** coûte ses propres passes.
- **Les planètes invisibles ne coûtent rien.** Celles hors de l’écran sont éliminées, et \`planet.visible = false\` en ignore une.
- La planète **tellurique** avec nuages est la plus coûteuse. Ses cartes météo occupent 9 Mo de près, et bien moins quand elle est petite à l’écran (elles sont dimensionnées en conséquence : 128, 256 ou 512 texels par face du cube).
- \`planetRenderer.info\` → \`{ planets, culled, pending, impostors, captures }\` pour la dernière image.

### Planètes lointaines : imposteurs

Une planète dont le rayon à l’écran est inférieur à \`impostorPixels\` (90 px par
défaut) est dessinée comme un **imposteur**. Le même pipeline la rend dans un
emplacement d’un atlas HDR partagé, depuis le point de vue courant, et un
billboard affiche cette image à chaque frame. Le rendu est identique au rendu
complet et écrit la même profondeur : votre géométrie l’occulte toujours et
est occultée par lui. L’image est rafraîchie quand elle devient obsolète : la
direction de vue ou du soleil a changé (\`impostorAngle\`), la distance ou la
taille a changé, un paramètre a été modifié, ou \`impostorRefresh\` secondes de
temps planétaire se sont écoulées (nuages, vagues). Au plus \`impostorUpdates\`
images sont recalculées par frame, les plus anciennes d’abord.

Rien à configurer : un système solaire de petites planètes coûte quelques
billboards plus deux ou trois petits rendus par frame. Les étoiles sont
toujours dessinées en entier (leur éblouissement s’étend sur toute l’image).
Désactivez-le avec \`{ impostors: false }\`.

Pour les corps très lointains, vous pouvez toujours basculer vers un mesh
pré-calculé statique avec \`THREE.LOD\`. \`PlanetRenderer\` ne dessine que les
planètes visibles, et \`renderer.render()\` met d’abord le LOD à jour :

\`\`\`js
const lod = new THREE.LOD();
lod.addLevel(new Planet({ preset: 'mars', seed: 3, lightSource: sun }), 0);
lod.addLevel(await bakePlanet(renderer, { preset: 'mars', seed: 3, textureSize: 512 }), 40000);
scene.add(lod);
\`\`\`

## Charger sans blocage

WebGL lie un programme de shader à son premier dessin, puis attend le pilote.
Pour le shader du terrain, cela prend des secondes pendant lesquelles la page
est figée. \`PlanetRenderer\` ne fait jamais cela : il compile en arrière-plan
tous les programmes dont une planète a besoin (\`KHR_parallel_shader_compile\`)
et ignore la planète jusqu’à ce qu’ils soient prêts (\`info.pending\`). Pour
afficher une planète dès sa toute première image, préparez-la derrière votre
écran de chargement :

\`\`\`js
await planets.prepare(scene, camera, {
  onProgress: ({ stage, progress }) => loadingBar.set(progress),   // 0..1
});
// le prochain planets.render() dessine tout en qualité maximale
hideLoadingScreen();
\`\`\`

\`prepare()\` compile les programmes en parallèle, exécute les pré-calculs GPU
ponctuels (bruit des nuages, transmittance, premier état météo) par tranches à
chaque image, et effectue un premier dessin de chaque programme. Passez
\`{ modes: true }\` pour compiler aussi les autres types d’astres et les couches
facultatives (nuages, anneaux), afin que les changements ultérieurs n’attendent
jamais. \`PlanetViewer.prepare()\` fait de même et se résout une fois sa première
image affichée dans le canvas.

## Réglages de performance

| Paramètre | Effet |
|---|---|
| \`cloudsEnabled\` | La passe des nuages volumétriques est l’élément le plus coûteux d’une planète tellurique |
| \`cloudQuality\` | Nombre maximal de pas de raymarching (64 par défaut). La longueur des pas suit la structure des nuages, donc la plupart des rayons en demandent bien moins |
| \`cloudResolution\` | Budget de résolution de la passe des nuages (0,25–1). Les planètes petites à l’écran obtiennent automatiquement la pleine résolution, et seul le rectangle à l’écran de la couche nuageuse est tracé |
| \`chunkRes\`, \`maxDepth\`, \`splitFactor\` | Densité du LOD du terrain : taille de grille par chunk, profondeur de l’arbre, distance de subdivision. Tout le terrain est un seul dessin instancié par variante de shader |
| \`octaves\` | Octaves de bruit (à la compilation) |
| \`scissor\` (option du renderer) | Laissez-le activé : les planètes ne calculent que leur rectangle à l’écran |
| \`impostors\`, \`impostorPixels\` (options du renderer) | Planètes lointaines en billboards (voir plus haut) |

**Niveau de détail.** Le LOD du terrain utilise le geomorphing : les sommets
d’un chunk glissent vers la grille de son parent quand la caméra s’éloigne, si
bien que les chunks se subdivisent et fusionnent sans saut visible.

## Sélectionner et placer des objets sur une planète

\`\`\`js
const hits = raycaster.intersectObject(planet);           // sphère à planet.surfaceRadius
const dirLocal = new THREE.Vector3(0.3, 0.8, -0.5);
const base = planet.getSurfacePoint(dirLocal);            // position monde sur le terrain ou la mer
building.position.copy(base);
\`\`\`

\`getSurfacePoint\` et \`getSurfaceRadius\` lisent une copie CPU des octaves de base
du terrain. Elle correspond étroitement au terrain rendu, mais pas aux octaves
de détail les plus fines.

## Limitations

- Seule la \`PerspectiveCamera\` est prise en charge. Les caméras orthographiques sont ignorées avec un avertissement, et WebXR / \`ArrayCamera\` n’est pas pris en charge.
- Il y a un seul soleil par planète.
- Une planète est toujours rendue sur toute la hauteur de l’image à la résolution de sortie. Les vues en écran partagé (\`setViewport\`) ne sont pas encore prises en charge.
- Les tampons de profondeur à Z inversé ne sont pas pris en charge.
`,Ta="# Référence de l’API\n\n```js\nimport {\n  Planet, PlanetRenderer, PlanetViewer, bakePlanet, PlanetPass,\n  listPresets, findPreset, validateParams, PARAM_DOCS,\n  DEFAULT_PARAMS, PLANET_PRESETS, GAS_PRESETS, STAR_PRESETS, DEFAULT_STAR_BODY, VERSION,\n} from 'procedural-planets';\nimport { createPlanetArchive, downloadPlanetArchive, exportPlanetGLB, toGLB } from 'procedural-planets/export';\n```\n\nLes déclarations TypeScript sont fournies avec le package (`types/index.d.ts`,\n`types/export.d.ts`, `types/simulation.d.ts`). Chaque paramètre est typé dans l’interface\n`PlanetParams`.\n\n---\n\n## `Planet` — hérite de `THREE.Object3D`\n\nUn astre procédural : une planète tellurique, une géante gazeuse ou une étoile.\nAjoutez-le à votre scène, transformez-le ou imbriquez-le comme n’importe quel\nobjet. Il est dessiné par un `PlanetRenderer`, pas par `renderer.render()`.\n\n### `new Planet(options?)`\n\n| Option | Type | Description |\n|---|---|---|\n| `type` | `'terrestrial' \\| 'gas' \\| 'star'` | Type d’astre. Par défaut : celui du préréglage, sinon `'terrestrial'` |\n| `preset` | nom de préréglage | Une apparence nommée ([presets.md](../presets.md)). Lève une erreur si elle est inconnue ou ne correspond pas à `type` |\n| `params` | objet | Un objet de paramètres complet (par exemple issu du studio). Les clés à plat le remplacent |\n| `lightSource` | `Object3D \\| Vector3 \\| null` | Voir [`lightSource`](#lightsource) |\n| `starShader` | chaîne | Corps GLSL personnalisé de `starSurface()` (étoiles) |\n| `terrain` | objet | D’où vient le relief : `{ mode: 'procedural' }` (bruit, par défaut), `{ mode: 'nodes', graph }` ([graphes de nœuds de hauteur](studio-interop.md#height-node-graphs)) ou `{ mode: 'simulated', simulation? }` ([terrain simulé](#simulated-terrain)) |\n| `simulation` | bake, octets ou `null` | Les cartes d’un terrain simulé, comme pour [`setSimulation()`](#simulated-terrain) |\n| `name` | chaîne | `Object3D.name` |\n| *tout paramètre* | | `seed`, `radius`, `seaLevel`, … ([parameters.md](../parameters.md)) |\n\nLes paramètres sont résolus dans cet ordre : valeurs par défaut ← préréglage ←\n`params` ← options à plat. Les clés inconnues et les valeurs du mauvais type\nsont ignorées avec un avertissement.\n\n### Propriétés\n\n| Propriété | Description |\n|---|---|\n| `planetType` | `'terrestrial' \\| 'gas' \\| 'star'` (lecture seule ; `Object3D.type` vaut `'Planet'`) |\n| `params` | Les paramètres courants, entièrement résolus. À traiter en lecture seule : utilisez `set()` |\n| `terrain` | Une copie détachée de la configuration de terrain appliquée : `{ mode, graph?, simulation? }` (lecture seule ; utilisez `setTerrain()`) |\n| `simulation` | L’image ou le bake dont un terrain simulé est tiré, ou `null` (lecture seule ; utilisez `setSimulation()`) |\n| `lightSource` | La provenance de la lumière du soleil (ci-dessous) |\n| `time` | Horloge des shaders en secondes (vagues, écoulement gazeux, surface stellaire) |\n| `cloudTime` | Horloge intégrée des nuages |\n| `weather` | Météo régionale et chronométrée : systèmes `add` / `update` / `remove`, `sample`, `strike`, l’horloge météo ([weather.md](weather.md)) |\n| `transitioning` | Clés de paramètres dont une `transition()` est en cours |\n| `boundingRadius` | Rayon, en espace local, englobant tout ce qui est dessiné (atmosphère, anneaux, couronne). Sert à l’élimination hors champ |\n| `surfaceRadius` | Rayon, en espace local, de la surface solide ou liquide. Sert à la sélection |\n| `starShaderBody` | Le GLSL de `starSurface()` utilisé |\n| `isPlanet` | `true` |\n\n#### `lightSource`\n\n- **`Object3D`** : une étoile `Planet`, une `PointLight`, n’importe quel objet. La lumière vient de sa position monde.\n- **`DirectionalLight` / `SpotLight`** : la direction de la cible de la lumière vers la lumière, comme three la définit.\n- **`Vector3`** : une direction en espace monde pointant *vers* le soleil.\n- **`null`** : utilise les paramètres `sunAzimuth` / `sunElevation`, dans le repère local de la planète.\n\n### Méthodes\n\n| Méthode | Description |\n|---|---|\n| `set(patch)` / `set(key, value)` | Modifie des paramètres en direct (validés ; les couleurs acceptent `[r,g,b]`, `'#rrggbb'`, `0xrrggbb`, `THREE.Color`). Renvoie `this` |\n| `get(key)` | La valeur d’un paramètre (les couleurs sous forme d’un nouveau tableau `[r,g,b]`) |\n| `applyPreset(name, { setType = true })` | Applique un préréglage. Un préréglage tellurique réinitialise d’abord toutes les clés telluriques (la graine est conservée). Un préréglage gazeux ou stellaire réinitialise son propre domaine. Change le type d’astre sauf avec `setType: false` |\n| `randomizeSeed()` | Nouvelle graine aléatoire ; la renvoie |\n| `setStarShader(glsl, renderer?)` | Remplace la fonction de surface de l’étoile. Avec un renderer, ou après le premier rendu, sa compilation est d’abord vérifiée. Renvoie `{ ok, error? }` |\n| `setTerrain(terrain, { renderer? })` | `Promise` : change la source du terrain (`procedural`, `nodes`, `simulated`). Avec un renderer, la compilation des nouveaux shaders est d’abord vérifiée. Se résout avec `{ ok, revision, error?, diagnostics? }` ; un candidat en échec conserve le terrain précédent |\n| `setTerrainGraph(graph, { renderer? })` | `Promise` : `setTerrain({ mode: 'nodes', graph })` |\n| `setSimulation(data)` | Donne ses cartes à un terrain simulé : un bake, ses octets encodés (`Uint8Array` / `ArrayBuffer`), une image clé de la chronologie, ou `null` pour un monde océan vide. Les cartes sont remplacées sur place, aucun shader n’est recompilé. Renvoie `this` |\n| `getSurfaceRadius(localDir)` | Rayon du terrain le long d’une direction locale (copie CPU du champ de hauteur de base) |\n| `getSurfacePoint(localDir, target?)` | Point **en espace monde** sur le terrain ou la mer le long d’une direction locale |\n| `raycast(raycaster, intersects)` | Prise en charge de `THREE.Raycaster` (une sphère à `surfaceRadius`) |\n| `update(delta)` | Avance les horloges. `PlanetRenderer` l’appelle sauf si `autoUpdate` est désactivé |\n| `transition(patch, { duration })` | Fait glisser les paramètres numériques / couleurs vers de nouvelles valeurs en `duration` secondes de temps planétaire. Les clés qui reconstruisent / recalculent et les nombres changent immédiatement. Renvoie `this` |\n| `addEventListener('lightning', fn)` | Chaque éclair : `{ position (monde), direction (locale), intensity, ground, system }` |\n| `serialize()` | `{ app, version, mode, params, terrain, paint }`, la même forme que le `planet_preset.json` du studio. Les cartes d’un terrain simulé n’en font pas partie |\n| `clone()` / `copy(source)` | Clone d’Object3D, y compris les paramètres, le terrain, les cartes de simulation, la source de lumière et le shader d’étoile |\n| `dispose()` | Libère les ressources GPU de la planète |\n| `setParam(key, value)` | Modificateur bas niveau d’une seule clé, **sans validation** (utilisé par l’interface du studio) |\n\n### `Planet.fromJSON(json, options?)`\n\nConstruit une planète à partir de l’un de ces éléments :\n- un export du studio (`planet_preset.json` / `star_preset.json`, shader d’étoile personnalisé compris)\n- un projet enregistré du studio (`{ params }`)\n- un simple objet de paramètres\n- une chaîne JSON de l’un des éléments ci-dessus\n\nLes jeux de paramètres enregistrés par d’anciennes versions du studio sont\nmigrés. `options` sont des options de constructeur supplémentaires, qui\nremplacent les paramètres chargés.\n\n---\n\n## `PlanetRenderer`\n\nDessine des `Planet` avec votre `THREE.WebGLRenderer` (WebGL2). Créez-en **un\npar renderer** ; il possède les tampons GPU partagés par les planètes.\n\n### `new PlanetRenderer(renderer, options?)`\n\n| Option | Défaut | Description |\n|---|---|---|\n| `background` | `'transparent'` | `'transparent'` : composition sur votre image. `'stars'` : la planète la plus lointaine occupe l’image (opaque, avec un champ d’étoiles) |\n| `output` | `'auto'` | `'auto'` : affichage pour le canvas et les cibles sRGB, linéaire pour les cibles linéaires. `'display'` : tone mapping ACES (sRGB). `'linear'` : HDR linéaire prémultiplié (pour les pipelines HDR / composer) |\n| `depthTest` | `true` | Les planètes sont masquées par votre géométrie |\n| `depthWrite` | `true` | La surface des planètes est écrite dans votre tampon de profondeur |\n| `scissor` | `true` | Ne calcule que le rectangle de chaque planète à l’écran |\n| `autoUpdate` | `true` | Avance les horloges des planètes avec une horloge interne quand `render()` ne reçoit pas de `delta` |\n| `maxDelta` | `0.05` | Limite du pas de l’horloge interne (secondes) |\n| `impostors` | `true` | Dessine les planètes lointaines comme des imposteurs (voir l’[intégration](embedding.md#distant-planets-impostors)) |\n| `impostorPixels` | `90` | Rayon à l’écran (px) sous lequel une planète devient un imposteur |\n| `impostorUpdates` | `2` | Nombre maximal d’images d’imposteurs recalculées par frame |\n| `impostorAngle` | `0.6` | Changement de direction de vue ou du soleil (degrés) qui rend un imposteur obsolète |\n| `impostorRefresh` | `0.5` | Secondes d’horloge planétaire entre deux rafraîchissements d’imposteur (nuages, vagues) |\n| `impostorAtlasSize` | `2048` | Plus grand côté de l’atlas d’imposteurs (px) ; il commence à 512 (2 Mo) et double quand il est plein |\n\n### Méthodes\n\n| Méthode | Description |\n|---|---|\n| `render(planets, camera, { target?, delta? })` | Dessine chaque planète visible de `planets` : une arborescence d’objets (par ex. votre scène), une `Planet` ou un tableau. `camera` doit être une `PerspectiveCamera`. `target` vaut par défaut la cible de rendu courante du renderer et nécessite un tampon de profondeur pour l’occultation. Appelez-la après votre scène opaque |\n| `prepare(planets, camera?, options?)` | `Promise` : prépare les planètes sans bloquer la page. Les shaders se compilent en parallèle (`KHR_parallel_shader_compile`), les pré-calculs GPU ponctuels s’exécutent par tranches à chaque image, et la promesse se résout quand le prochain `render()` les dessine en qualité maximale : le bon moment pour masquer un écran de chargement. Options : `modes` (compile aussi les autres types d’astres, `false` par défaut), `bake` (`true` par défaut), `target`, `onProgress({ stage, progress, stageEnd, done, total })` |\n| `compile(planets, camera?)` | `Promise` : `prepare()` sans les pré-calculs |\n| `setOptions(options)` | Modifie les options à l’exécution |\n| `release(planet)` | Libère immédiatement l’imposteur en cache d’un astre retiré ; l’appelant reste propriétaire de la Planet |\n| `dispose()` | Libère les tampons partagés (les planètes sont libérées séparément) |\n| `info` | `{ planets, culled, pending, impostors, captures }` pour le dernier `render()` |\n| `pending` | Planètes ignorées par le dernier `render()` parce que leurs shaders sont encore en compilation |\n\n`render()` ne compile jamais un shader sur le moment. Une planète dont les\nprogrammes se compilent encore en arrière-plan est ignorée (`info.pending`)\nplutôt que de figer la page ; appelez d’abord `prepare()` pour l’afficher dès\nsa première image.\n\nLe moteur de rendu restaure l’état du renderer hôte qu’il modifie : cible de\nrendu, couleur et alpha d’effacement, `autoClear`, scissor.\n\n### Nettoyage en streaming\n\nPour retirer un astre en direct, appelez `planetRenderer.release(planet)` pour\nrendre immédiatement son emplacement d’imposteur, puis retirez et libérez la\n`Planet` dont l’appelant est propriétaire. `planetRenderer.dispose()` libère le\npipeline partagé et l’atlas quand toute la vue se ferme.\n\n---\n\n## `PlanetViewer`\n\nUne vue autonome d’une seule planète : son propre `WebGLRenderer`, sa caméra,\nses `OrbitControls`, sa boucle de rendu et son arrière-plan étoilé.\n\n### `new PlanetViewer(options)`\n\n| Option | Défaut | Description |\n|---|---|---|\n| `canvas` | — | Canvas dans lequel rendre… |\n| `container` | — | …ou élément dans lequel créer un canvas pleine taille (l’un des deux est requis) |\n| `planet` | terran | Une `Planet` (que le viewer ne libérera pas) ou des options de `Planet` |\n| `controls` | `true` | `OrbitControls` |\n| `autoStart` | `true` | Démarre la boucle de rendu |\n| `pixelRatio` | `2` | Ratio de pixels maximal de l’appareil |\n| `onStats` | — | `({ fps, triangles, drawCalls, chunks, pending }) => void`, environ 2 Hz |\n\n### Membres\n\n| Membre | Description |\n|---|---|\n| `planet`, `renderer`, `camera`, `controls`, `planetRenderer`, `canvas` | Les composants |\n| `setPlanet(planetOrOptions)` | Remplace la planète ; renvoie la nouvelle |\n| `frame()` | Remet la caméra dans la vue de trois quarts par défaut |\n| `start()` / `stop()` / `running` | Boucle de rendu |\n| `renderOnce()` | Une image, sans avancer le temps |\n| `prepare({ onProgress?, modes? })` | `Promise` : compile les shaders, exécute les pré-calculs et dessine la première image. Se résout une fois cette image en qualité finale affichée dans le canvas |\n| `screenshot(w = 1920, h = 1080)` | URL de données PNG en résolution native, quels que soient les réglages de performance de la vue |\n| `captureThumbnail(w = 480, h, type = 'image/webp', quality)` | `Promise<string>` : une petite copie de la prochaine image qui dessine la planète (sans rendu supplémentaire) |\n| `dispose()` | Libère tout (et retire le canvas qu’il a créé) |\n\nLes réglages **Perf → Rendu** du studio s’appliquent aux trois types d’astres.\nAvec `viewer.planet.set({ renderResolution: 0.5, upscaler: 'spatial' })`, le\nrendu se fait à la moitié de la largeur et de la hauteur du tampon de dessin\n(un quart des pixels), puis l’image est reconstruite à la pleine résolution du\ncanvas. `renderResolution` accepte 0,25–1 et vaut 1 par défaut ; à 1, la passe\nde reconstruction est ignorée. `upscaler` vaut `'bilinear'` par défaut\n(interpolation linéaire matérielle). `'spatial'` utilise une reconstruction\nbicubique Catmull-Rom, bornée à la plage de couleurs locale pour éviter les\nhalos, sans historique d’images. Ces réglages sont enregistrés avec la planète\nmais n’affectent que `PlanetViewer`, studio compris, et non les scènes hôtes\ndessinées avec `PlanetRenderer`. Les changements de préréglage les conservent.\n\n---\n\n## `bakePlanet(renderer, options?)` → `Promise<Group>`\n\nPré-calcule une planète en simples meshes avec `MeshStandardMaterial`, éclairés\npar les lumières de votre scène. Voir [baking.md](baking.md).\n\n| Option | Défaut | Description |\n|---|---|---|\n| `planet` | — | Une `Planet` à pré-calculer. Sinon, les autres options sont des options de `Planet` (`preset`, `seed`, …) |\n| `meshResolution` | `128` | Quads par côté de face du cube (tellurique) / segments de sphère |\n| `textureSize` | `1024` | Taille de texture par face du cube, ou largeur de la carte équirectangulaire |\n| `water` | `true` | Coquille océanique translucide |\n| `atmosphere` | `true` | Liseré atmosphérique de Fresnel, ou halo de couronne pour les étoiles |\n| `rings` | `true` | Anneaux des géantes gazeuses |\n| `bakeLighting` | `false` | Intègre un soleil fixe dans les textures |\n| `starMaterial` | `'basic'` | Surface de l’étoile : `'basic'` (non éclairée) ou `'standard'` (émissive) |\n| `onProgress` | — | `(message) => void` |\n\nLe groupe renvoyé possède une méthode `dispose()`, et son `userData.params`\ncontient les paramètres pré-calculés.\n\n---\n\n## `PlanetPass` — passe EffectComposer\n\n`new PlanetPass(scene, camera, options?)`. Les options sont celles de\n`PlanetRenderer` (`output` vaut `'linear'` par défaut), ou `{ planetRenderer }`\npour en réutiliser un. Placez-la juste après la `RenderPass` et terminez la\nchaîne par une `OutputPass`. Voir le [guide d’intégration](embedding.md#effectcomposer).\n\n---\n\n## Terrain simulé\n\nLe relief et le climat d’une planète tellurique peuvent venir d’une simulation\nde son histoire : tectonique des plaques, érosion par les rivières, vents et\npluie. La simulation tourne une fois et produit un jeu de cartes, le **bake**,\ndont est tirée une `Planet` en `terrain.mode: 'simulated'`. Le guide se trouve\ndans [simulation.md](simulation.md).\n\nTout ce que contient cette section est aussi exporté par\n`procedural-planets/simulation`, un point d’entrée sans three.js ni moteur,\npour un Web Worker ou Node.js (types dans `types/simulation.d.ts`).\n\n```js\nimport {\n  simulatePlanet, runSimulation, normalizeSimSettings, simulationKey,\n  encodeSimBake, decodeSimBake, frameBiomes, riverSegments,\n  SIM_DEFAULTS, SIM_QUALITY, SIM_BIOMES, SIM_SEA_LEVEL, SIM_KM_RANGE, SIM_VERSION, RIVER_STRIDE,\n} from 'procedural-planets';\n\nconst result = await simulatePlanet({ seed: 42, plates: 12, duration: 600 }, {\n  onProgress: ({ phase, progress, t }) => console.log(phase, progress, t),\n  onFrame: (frame) => planet.setSimulation(frame),\n});\nplanet.setSimulation(result.bake);\n```\n\n### Fonctions\n\n| Fonction | Description |\n|---|---|\n| `simulatePlanet(settings?, options?)` | `Promise<{ bake, encoded, events } \\| null>` : lance une simulation sur le fil appelant, par courtes tranches. Options : `onProgress({ phase, progress, t })`, `onFrame(frame)` (les images clés de la chronologie), `signal` (un `AbortSignal` ; la promesse se résout alors avec `null`), `sliceMs` (`24` par défaut, le temps travaillé avant de rendre la main à la page), `encode` (`true` par défaut ; `false` saute la compression et donne `encoded: null`) |\n| `runSimulation(settings?, { encode = true })` | La même simulation sous forme de générateur synchrone, sans dépendance à three.js ni au DOM : à dérouler dans un Web Worker. Produit `{ type: 'progress', phase, progress, t }`, `{ type: 'frame', frame }`, puis `{ type: 'done', bake, encoded, events }` |\n| `normalizeSimSettings(input?)` | Un objet de réglages complet et borné. Les clés inconnues sont retirées |\n| `simulationKey(input?)` | Une chaîne qui identifie le résultat de ces réglages (`sim2-…`) : mêmes clés, mêmes planètes. À utiliser comme clé de cache |\n| `encodeSimBake(bake)` | Compresse un bake ou une image clé en un seul `Uint8Array` (sans perte ; environ 1 Mo en qualité `standard`) |\n| `decodeSimBake(bytes)` | Le bake retrouvé à partir de ses octets (`Uint8Array` ou `ArrayBuffer`). Lève une erreur si les données ne sont pas un bake |\n| `frameBiomes(frame)` | `Uint8Array` : un biome par texel, comme indice dans `SIM_BIOMES` |\n| `riverSegments(rivers, steps = 4)` | Le réseau de rivières d’un bake en morceaux droits, `steps` par tronçon, en degrés : un `Float32Array` de 6 valeurs par morceau (longitude, latitude et force 0–1 de son extrémité amont, puis de son extrémité aval). Pour une carte ou votre propre géométrie |\n\n### Réglages\n\n| Clé | Défaut | Plage | Signification |\n|---|---|---|---|\n| `seed` | `1337` | entier | Tout en découle |\n| `plates` | `12` | 4 – 24 | Plaques tectoniques au départ |\n| `duration` | `600` | 50 – 3000 | Temps simulé, en millions d’années |\n| `land` | `0.3` | 0.08 – 0.7 | Part de la surface au-dessus de la mer |\n| `plateSpeed` | `1` | 0.3 – 2.5 | 1 = les plaques de la Terre |\n| `erosion` | `1` | 0 – 2.5 | Force des rivières et de l’altération |\n| `temperature` | `0` | −25 – 25 | Décalage global, en degrés C |\n| `rainfall` | `1` | 0.2 – 2.5 | 1 = les précipitations moyennes de la Terre |\n| `quality` | `'standard'` | `'draft'`, `'standard'`, `'high'` | Résolution des plaques et des cartes |\n\n### Images et bakes\n\nUne image est un jeu de cartes latitude / longitude de `width` × `height`\ntexels (ligne 0 au pôle sud, colonne 0 à la longitude −180°), au temps simulé\n`t` (en millions d’années) :\n\n| Champ | Type | Contenu |\n|---|---|---|\n| `elevation` | `Int16Array` | km × 2000, niveau de la mer à 0 |\n| `ruggedness` | `Uint8Array` | À quel point la croûte est plissée |\n| `climate` | `Uint8Array` (RGBA) | Température au niveau de la mer, indice d’humidité, continentalité, force des rivières |\n| `precip` | `Uint8Array` | Précipitations, codées en racine carrée |\n| `plates` | `Uint8Array` | Identifiant de plaque |\n| `boundaries` | `Uint8Array` | 0 aucune, 1 convergente, 2 divergente, 3 transformante |\n| `rivers` | `Float32Array` | Bakes uniquement : le réseau de rivières, `RIVER_STRIDE` (8) valeurs par tronçon, une courbe de Bézier quadratique sur la sphère : longitude et latitude (radians) de son extrémité amont, de son point de contrôle et de son extrémité aval, puis sa force (0–1) en amont et en aval |\n| `stats` | objet | `{ land, ice, peak, deep, meanTemp, landRain, plates }` : parts de la surface, km, °C, mm par an |\n\nUn bake est la dernière image en pleine résolution, avec en plus `key` (sa\n`simulationKey`), `settings` et `events` : `{ t, type, plates }`, où `type`\nvaut `'collision'`, `'rift'` ou `'subducted'`.\n\nLa planète dessine les rivières d’un bake comme de l’eau, à partir des\ncourbes elles-mêmes (un ruban lisse à tout niveau de zoom, avec un lit creusé\ndans le relief) ; le paramètre `riverWidth` règle leur largeur et `0` les\nretire. Les images clés ne portent pas de réseau de rivières, pas plus que\nles bakes encodés par la version 0.6.0 : ils se chargent tels quels, sans\nrivières.\n\n### Constantes\n\n| Export | Description |\n|---|---|\n| `SIM_DEFAULTS` | Les réglages par défaut (figés) |\n| `SIM_QUALITY` | Par qualité : `{ tect, fine, frames }`, la résolution par face de cube des plaques et du relief, et le nombre d’images clés. Les cartes font `4 × fine` par `2 × fine` texels |\n| `SIM_BIOMES` | Les biomes : `{ id, label, color: [r, g, b] }` (0–255), indexés par `frameBiomes()` |\n| `SIM_SEA_LEVEL` | `0.4` : le paramètre `seaLevel` qu’attend une planète simulée |\n| `SIM_KM_RANGE` | `15` : kilomètres de relief par unité de hauteur au-dessus de la mer |\n| `SIM_VERSION` | Version du modèle de simulation, incluse dans chaque `simulationKey` |\n| `RIVER_STRIDE` | `8` : valeurs par tronçon d’un réseau de rivières (`bake.rivers`) |\n\n---\n\n## Utilitaires et données\n\n| Export | Description |\n|---|---|\n| `listPresets()` | `{ terrestrial: string[], gas: string[], star: string[] }` |\n| `findPreset(name)` | `{ mode, preset: { label, patch } }` ou `null` |\n| `validateParams(patch)` | `{ params, unknown, invalid }` : les valeurs normalisées, plus les clés rejetées |\n| `normalizeParam(key, value)` | `{ ok, value }` pour une clé |\n| `resolvePlanetParams(options)` | L’objet de paramètres complet qu’utiliserait `new Planet(options)` |\n| `migrateParams(params, …)` | Met à niveau un ancien jeu de paramètres du studio |\n| `PARAM_DOCS` | Métadonnées par paramètre : `{ domain, group, label, type, default, description, min?, max?, step?, structural? }`. Pratique pour construire des interfaces |\n| `DEFAULT_PARAMS`, `GAS_DEFAULTS`, `STAR_DEFAULTS` | Valeurs par défaut |\n| `PLANET_PRESETS`, `GAS_PRESETS`, `STAR_PRESETS` | Tables de préréglages `{ name: { label, patch } }` |\n| `DEFAULT_STAR_BODY` | Le GLSL par défaut de `starSurface()` (point de départ pour `setStarShader`) |\n| `PLANET_TYPES` | Nom de type → mode de rendu |\n| `WEATHER_TYPES`, `MAX_WEATHER_SYSTEMS` | Types de systèmes météo et nombre d’emplacements GPU |\n| `normalizeWeatherSystem(def)` | Une définition de système météo complétée et validée (ou `null`) |\n| `latLonToDirection(lat, lon)`, `directionToLatLon(dir)` | Degrés ↔ direction locale de la planète (la convention de la météo) |\n| `VERSION` | Version du package |\n\n---\n\n## `procedural-planets/export`\n\nC’est un point d’entrée séparé, pour que le package principal n’embarque ni\n`fflate` ni les exporteurs de three.\n\n| Fonction | Description |\n|---|---|\n| `createPlanetArchive(renderer, planet, options?)` | Pré-calcule et empaquette une planète comme le bouton Export du studio. Renvoie `{ blob, filename, files }` |\n| `downloadPlanetArchive(renderer, planet, options?)` | La même chose, puis déclenche un téléchargement dans le navigateur |\n| `exportPlanetGLB(renderer, planet, options?)` | Pré-calcule en glTF binaire (`Uint8Array`). Options identiques à `bakePlanet` |\n| `toGLB(object)` | glTF binaire de n’importe quel `Object3D` |\n| `downloadBlob(blob, filename)` | Utilitaire de téléchargement dans le navigateur |\n\nOptions de l’archive :\n\n| Option | Défaut | Description |\n|---|---|---|\n| `format` | `'glb'` | `'glb'`, ou `'obj'` (+ textures PNG) |\n| `meshResolution` | `128` | |\n| `textureSize` | `1024` | |\n| `water` | `false` | Coquille océanique |\n| `bakeLighting` | `false` | |\n| `includeMesh` | `true` | |\n| `bakeColor` | `true` | |\n| `preset` | `true` | Inclut le JSON des paramètres |\n| `onProgress` | — | |\n\n## Calques de peinture à l’exécution\n\n`Planet.serialize()` inclut une section `paint` explicite, indépendante de\n`params`, `terrain` et des données de l’éditeur. `Planet.fromJSON()` et\n`clone()` la restaurent. Un ancien JSON sans peinture reste non peint. Les\nrequêtes de surface telluriques et le déplacement GPU du terrain utilisent tous\nles deux :\n\n```js\nfinalRadius = radius + baseElevation(direction) + paintHeightOffset(direction);\n```\n\n`getBaseElevation(localDirection)` renvoie l’élévation procédurale / issue des\nnœuds avant peinture, en unités locales. `getSurfaceRadius(localDirection)`\ninclut la hauteur peinte. `getSurfacePoint()` respecte en plus le niveau de\nl’océan. Le raycasting d’une planète tellurique peinte s’affine contre le\nterrain déplacé ; les planètes non peintes conservent l’ancien raycasting\napproximatif sur une sphère. Les requêtes de rayon des géantes gazeuses et des\nétoiles ignorent la peinture tellurique conservée.\n\n```js\nconst snapshot = planet.serialize();\nconst restored = Planet.fromJSON(snapshot);\nrestored.setPaint(snapshot.paint); // restaure uniquement les calques d'exécution\nrestored.setPaint(null);           // efface uniquement la peinture\n```\n\n`planet.paint` est un instantané `SerializedPlanetPaint` détaché. La version 1\nutilise `mapping: 'cube-vertices'`, une `resolution` de 16 à 512 quads par face\n(Studio : 256), `encoding: 'sparse-zlib-f32le'` et des `data` en base64. Seules\nles tuiles 16×16 non vides sont stockées, avec six canaux Float32 par sommet :\nvariation de hauteur signée, côte/fond marin, sable, végétation, roche et neige.\nLa charge utile stocke les coordonnées des tuiles et des flottants little-endian\ncompressés sans perte avec zlib. Les consommateurs doivent conserver cette\nsection versionnée plutôt que de modifier les échantillons binaires à la main.\n\nLes documents de peinture malformés ou non pris en charge lèvent une erreur\navant de modifier les calques en direct. Les textures de peinture sont allouées\nà la demande, donc les planètes non peintes gardent le même profil mémoire\nqu’avant. React et le contrôleur de peinture du Studio ne font pas partie de la\nbibliothèque publique. Le runtime accepte la peinture enregistrée ; les API de\npinceau propres à l’éditeur restent internes.\n",La=`# Météo

Les planètes telluriques portent une **météo régionale et chronométrée** par-dessus
leur couche nuageuse : amas orageux, ouragans, fronts de pluie et ciels dégagés
qui se forment, se déplacent, déversent leur pluie, s’illuminent d’éclairs et se
dissipent. La météo est locale — chaque système est une calotte sur la sphère —
si bien qu’un hémisphère peut être orageux pendant que l’autre est dégagé.

La météo nécessite la couche nuageuse (\`cloudsEnabled\`) et \`weatherEnabled\`
(tous deux activés par défaut). Les géantes gazeuses et les étoiles ont leurs
propres tempêtes (\`gasStorms\`).

## Ce que vous obtenez

| Fonctionnalité | Aspect | Piloté par |
|---|---|---|
| **Orages** | Tours de cumulonimbus serrées à la base sombre et plate, rideaux de pluie, éclairs | \`type: 'storm'\`, \`stormCount\` |
| **Ouragans** | Un œil dégagé, un mur de l’œil imposant, une couverture centrale dense et deux bandes de pluie en spirale, en rotation (sens antihoraire au nord) | \`type: 'hurricane'\`, \`hurricaneCount\` |
| **Fronts de pluie** | Une longue couche stratiforme grise et plate avec une pluie continue | \`type: 'rain'\`, \`stormCount\` |
| **Ciels dégagés** | Un anticyclone qui dissout les nuages au-dessous de lui | \`type: 'clear'\` |
| **Pluie** | Rideaux de précipitations gris sous les nuages qui pleuvent (inclinés par le vent, s’évaporant en virga quand elle est faible), nuages d’orage plus sombres et plus lourds, sol mouillé (plus sombre) ; depuis une caméra sous les nuages, des traînées qui tombent et une visibilité réduite | \`rainAmount\`, le \`rain\` de chaque système |
| **Éclairs** | Des flashs qui illuminent le volume nuageux de l’intérieur, des éclairs nuage-sol, le sol éclairé autour des impacts ; un événement \`lightning\` par éclair | \`lightningAmount\`, le \`lightning\` de chaque système |

Les nuages convectifs denses du climat de fond pleuvent aussi d’eux-mêmes
(\`rainAmount\`) ; les éclairs ne viennent que des systèmes orageux.

## Trois sources de systèmes

Tous les systèmes partagent 8 emplacements GPU, remplis dans cet ordre :

1. **Exécution** — \`planet.weather.add()\` : des événements scriptés et chronométrés (non enregistrés).
2. **Épinglés** — le paramètre \`weatherSystems\` : enregistrés avec la planète et le
   projet du studio.
3. **Procéduraux** — \`stormCount\` / \`hurricaneCount\` : des systèmes qui se forment
   à un endroit aléatoire, se déplacent (les tempêtes tropicales dérivent vers
   l’ouest, celles des latitudes moyennes vers l’est, les ouragans vers l’ouest
   et vers les pôles) et se dissipent au bout d’environ \`stormLifetime\`
   secondes, après quoi un nouveau se forme ailleurs. Déterministes : la même
   graine et le même temps météo donnent la même météo.

## Paramètres

| Clé | Défaut | Signification |
|---|---|---|
| \`weatherEnabled\` | \`true\` | Systèmes, pluie et éclairs activés / désactivés |
| \`weatherSpeed\` | \`1\` | Vitesse de l’horloge météo (cycles de vie, trajectoires, rotation, éclairs) |
| \`stormCount\` | \`2\` | Amas orageux et fronts de pluie procéduraux actifs en même temps |
| \`hurricaneCount\` | \`1\` | Ouragans procéduraux actifs en même temps |
| \`stormSize\` | \`1\` | Multiplicateur de taille des systèmes procéduraux |
| \`stormLifetime\` | \`120\` | Durée de vie moyenne d’un système procédural (secondes météo) |
| \`rainAmount\` | \`0.5\` | Intensité des précipitations |
| \`rainColor\` | \`[0.6, 0.64, 0.7]\` | Teinte des rideaux de pluie (plus blanche pour la neige, plus sombre pour la cendre) |
| \`lightningAmount\` | \`0.5\` | Fréquence des éclairs |
| \`lightningBrightness\` | \`1\` | Luminosité des flashs |
| \`lightningColor\` | \`[0.78, 0.84, 1]\` | Couleur des flashs |
| \`weatherSystems\` | \`[]\` | Systèmes épinglés (ci-dessous) |

La couche nuageuse elle-même a gagné trois contrôles de forme et de lumière :
\`cloudTowering\` (des couches basses et plates aux hauts cumulonimbus),
\`cloudShear\` (les vents d’altitude inclinent les tours dans le sens du vent) et
\`cloudSilverLining\` (lueur de diffusion vers l’avant en direction du soleil).
Voir [parameters.md](../parameters.md). Une couche plus épaisse
(\`cloudThickness\`) construit des tours plus hautes à partir de davantage de
bourgeonnements plutôt que d’agrandir les mêmes nuages : la taille des
bourgeonnements ne croît qu’avec la racine carrée de l’épaisseur, tandis que les
tours restent à peu près aussi larges que la couche est haute.

## Définition d’un système

\`\`\`js
{
  type: 'hurricane',        // 'storm' | 'hurricane' | 'rain' | 'clear'
  lat: 18, lon: -45,        // degrés (y = pôle nord ; ou direction: Vector3)
  radius: 10,               // degrés d'arc
  intensity: 1,             // 0..1
  coverage: 1,              // quantité de nuages créée (clear : en retire)
  rain: 1,                  // 0..1 précipitations
  lightning: 0.5,           // 0..2 activité (x lightningAmount)
  tower: 0.85,              // 0..1 profondeur de la convection
  eye: 0.075,               // ouragans : rayon de l'œil, fraction du rayon
  spin: 0.12,               // ouragans : rad / s (par défaut : selon l'hémisphère)
  heading: 290, speed: 0.03,// trajectoire : degrés (0 nord, 90 est), degrés / s
  start: 0, duration: 0,    // cycle de vie en secondes météo (0 = permanent)
  fadeIn: 0, fadeOut: 0,    // secondes
  period: 0,                // se répète toutes les N secondes (0 = une fois)
}
\`\`\`

Seul \`type\` est obligatoire ; tout le reste a une valeur par défaut selon le
type. Un système grandit pendant son apparition et rétrécit pendant sa
disparition.

## Scripts

\`\`\`js
const planet = new Planet({ preset: 'ocean' });

// un orage qui se forme en 6 s, fait rage une minute, se dissipe en 10 s
const id = planet.weather.add({
  type: 'storm', lat: 12, lon: 40, radius: 5,
  duration: 76, fadeIn: 6, fadeOut: 10,
});

// le laisser s'intensifier et dériver vers le nord-est en 20 secondes
planet.weather.update(id, { radius: 8, lat: 20, lon: 48 }, { duration: 20 });

// un ouragan qui apparaît dans 30 s, prend de la vitesse et se déplace vers l'ouest
planet.weather.add({ type: 'hurricane', lat: 15, lon: -30, delay: 30, heading: 280, speed: 0.04 });

// dégager le ciel au-dessus d'un point, puis le laisser se refermer
const hole = planet.weather.add({ type: 'clear', lat: 0, lon: 0, radius: 15 });
setTimeout(() => planet.weather.remove(hole, { fadeOut: 8 }), 20000);

// les changements globaux glissent aussi
planet.transition({ cloudCoverage: 0.75, rainAmount: 0.9 }, { duration: 30 });

// le tonnerre
planet.addEventListener('lightning', (e) => {
  const delay = camera.position.distanceTo(e.position) / speedOfSound;
  setTimeout(() => playThunder(e.intensity), delay * 1000);
});

// gameplay : pleut-il ici ?
const { rain, hurricane } = planet.weather.sample(localDirection);
\`\`\`

| \`planet.weather\` | |
|---|---|
| \`time\` | L’horloge météo (secondes). Modifiez-la pour sauter ou rejouer (\`time = 0\`) |
| \`add(def)\` | Ajoute un système d’exécution ; renvoie son identifiant. Par défaut : démarre maintenant, apparaît en 4 s, disparaît en 6 s, permanent |
| \`update(id, patch, { duration })\` | Modifie un système ; les champs numériques glissent sur \`duration\` |
| \`remove(id, { fadeOut })\` / \`clear({ fadeOut })\` | Fait disparaître puis supprime |
| \`get(id)\` | Une copie d’une définition d’exécution |
| \`list()\` | Chaque système actif en ce moment : \`{ id, source, type, lat, lon, strength, radius, definition }\` |
| \`sample(direction)\` | \`{ rain, storm, hurricane, clear, lightning }\` d’après les systèmes à une direction locale de la planète |
| \`strike({ direction?, system?, intensity?, ground? })\` | Déclenche un éclair maintenant |
| \`enabled\` | Indique si la météo est rendue sur cette planète en ce moment |

\`planet.transition(patch, { duration })\` fait glisser n’importe quel paramètre
numérique ou de couleur ; les clés qui reconstruisent ou recalculent
(\`octaves\`, \`seed\`, \`cloudScale\`...) et les nombres changent immédiatement. Un
\`set()\` ultérieur de la même clé annule sa transition.

## Systèmes épinglés (enregistrés)

\`\`\`js
planet.set('weatherSystems', [
  { type: 'hurricane', lat: 16, lon: -50 },                                 // permanent
  { type: 'storm', lat: 5, lon: 20, start: 10, duration: 60, period: 180,   // toutes les 3 minutes
    fadeIn: 10, fadeOut: 15 },
]);
\`\`\`

Les systèmes épinglés suivent la chronologie météo à partir de 0 : ceux qui sont
chronométrés ou répétés se rejouent à l’identique à chaque chargement de la
planète.

## Performances

Les systèmes sont évalués analytiquement dans les shaders des nuages : aucune
texture supplémentaire, aucun recalcul quand ils se déplacent, tournent ou
s’estompent. Sans système actif, le coût se résume à une boucle qui s’arrête
aussitôt. À l’intérieur d’un système, la passe des nuages fait une lecture de
bruit supplémentaire par échantillon. Les rideaux de pluie ne sont parcourus que
là où les nuages au-dessus (ou l’air autour d’une caméra basse) pleuvent
réellement, les éclairs se résument à quelques uniforms, et les captures
d’imposteurs ignorent les éclairs. Pour supprimer entièrement la météo, réglez
\`weatherEnabled: false\` (ou \`stormCount\` / \`hurricaneCount\` à 0 et \`rainAmount\`
à 0 pour un ciel calme).

## Studio

L’onglet **Météo** regroupe les paramètres ci-dessus, l’horloge météo en direct
(avec *Redémarrer* pour rejouer les systèmes chronométrés), les **Événements en
direct** (faire apparaître un orage, un ouragan, un front de pluie ou un ciel
dégagé chronométré au centre de la vue, déclencher un éclair, tout faire
disparaître) et les **Systèmes épinglés** (enregistrés avec le projet, chacun
avec sa position, sa taille, son intensité, sa pluie, ses éclairs, sa rotation,
sa trajectoire et sa chronologie).
`,Ea=`# Pré-calcul et export

## \`bakePlanet()\` : des planètes statiques avec des matériaux standard

\`\`\`js
import { bakePlanet } from 'procedural-planets';

const mars = await bakePlanet(renderer, { preset: 'mars', seed: 3, radius: 1200, textureSize: 1024 });
mars.position.set(20000, 0, -5000);
scene.add(mars);
// ...
mars.dispose();   // géométries, matériaux, textures
\`\`\`

Une planète pré-calculée est un \`THREE.Group\` de meshes ordinaires :

| Astre | Meshes |
|---|---|
| Tellurique | Six faces de cube-sphère déplacées (\`Planet_pos_x\`, …), chacune avec sa propre texture de couleur ; en option une coquille océanique translucide (\`Planet_Ocean\`) et un liseré atmosphérique de Fresnel (\`Planet_Atmosphere\`) |
| Géante gazeuse | Une sphère UV avec une texture de bandes équirectangulaire, des anneaux (\`GasPlanet_Rings\`, texture radiale avec alpha), un liseré atmosphérique ; inclinée selon \`gasTilt\` comme la version en direct |
| Étoile | Une sphère UV avec une texture de surface équirectangulaire (\`MeshBasicMaterial\` non éclairé par défaut) et un halo de couronne additif |

Les textures de couleur sont rendues par **le même GLSL que la planète en
direct** : biomes, neige, bandes, taches et shaders d’étoile personnalisés sont
tous conservés. Le relief provient de la copie CPU du champ de hauteur. Les
meshes utilisent \`MeshStandardMaterial\` : les lumières, ombres, brouillard et
tone mapping de votre scène s’appliquent comme pour tout autre objet.

Ce qui n’est pas conservé : les nuages volumétriques, l’océan animé, la
diffusion atmosphérique, l’écoulement des géantes gazeuses et l’animation des
étoiles. Une planète pré-calculée est un instantané.

Pré-calculez une planète en direct existante pour obtenir exactement son
apparence :

\`\`\`js
const live = new Planet({ preset: 'alien', seed: 9, cloudCoverage: 0.3 });
const baked = await bakePlanet(renderer, { planet: live, textureSize: 512 });
\`\`\`

Le pré-calcul prend de quelques millisecondes à quelques secondes, selon
\`textureSize\` et \`meshResolution\`. Il bloque le GPU pendant son exécution :
faites-le pendant le chargement.

Usages typiques :
- planètes lointaines, comme niveau éloigné d’un \`THREE.LOD\` (voir [embedding.md](embedding.md#many-planets))
- des dizaines d’astres en arrière-plan
- cibles mobiles
- tout ce que vous voulez exporter

## Export vers des fichiers : \`procedural-planets/export\`

\`\`\`js
import { createPlanetArchive, downloadPlanetArchive, exportPlanetGLB } from 'procedural-planets/export';

// le bouton Export du studio : ZIP avec planet.glb (ou .obj + PNG) et planet_preset.json
await downloadPlanetArchive(renderer, planet, { format: 'glb', textureSize: 2048, water: true });

// ou garder les octets
const { blob, filename, files } = await createPlanetArchive(renderer, planet);
const glb = await exportPlanetGLB(renderer, planet, { meshResolution: 256 });   // Uint8Array
\`\`\`

Le \`planet_preset.json\` de l’archive contient tous les paramètres et se
recharge avec \`Planet.fromJSON()\` (voir [studio-interop.md](studio-interop.md)).

## Terrain peint

Tous les chemins de pré-calcul et d’export telluriques évaluent **la base
procédurale / issue des nœuds + le décalage de hauteur peint**. \`bakePlanet()\`,
\`exportPlanetGLB()\` et \`createPlanetArchive()\` conservent la peinture quand ils
figent un instantané d’exécution. Les sommets du GLB contiennent la géométrie
finale déplacée ; leurs textures de couleur pré-calculées utilisent les mêmes
poids de matériaux, la même palette et les mêmes dégradés de peinture que le
shader tellurique en direct. Le \`planet_preset.json\` du ZIP contient aussi le
champ \`paint\` versionné.

Les interactions, le curseur et l’interface du mode Peinture ne sont pas
exportés. La résolution du mesh exporté détermine toujours la quantité de
détails sculptés fins représentés : augmentez \`meshResolution\` pour les reliefs
étroits. L’océan et l’atmosphère conservent leurs options d’export existantes.
La peinture ne modifie jamais leur configuration.
`,Ca=`# Interopérabilité avec le Studio

Le studio (l’application de ce dépôt, \`npm run dev\`) est un éditeur visuel des
mêmes paramètres de \`Planet\`. Il existe trois façons de faire passer une planète
du studio à votre code.

## 1. « Utiliser en code » (panneau Export)

La section **Utiliser en code** du panneau Export affiche, et copie, l’astre
courant sous forme d’appel de constructeur. Le terrain procédural liste les
paramètres qui diffèrent des valeurs par défaut. Une planète qui contient un
graphe de nœuds utilise un instantané \`Planet.fromJSON()\` complet, qui conserve
la précision numérique et son graphe appliqué :

\`\`\`js
import { Planet, PlanetRenderer } from 'procedural-planets';

const planet = new Planet({
  type: 'gas',
  seed: 3141592,
  gasBandCount: 24,
  gasRingsEnabled: true,
  gasRingColor: [0.86, 0.8, 0.69],
});
scene.add(planet);
\`\`\`

## 2. Le JSON de préréglage exporté

**Export** produit un ZIP contenant \`planet_preset.json\` (\`star_preset.json\`
pour les étoiles, qui inclut un éventuel shader d’étoile personnalisé).
Chargez-le avec :

\`\`\`js
import presetJson from './planet_preset.json';
const planet = Planet.fromJSON(presetJson, { lightSource: sun });
\`\`\`

## 3. Projets enregistrés

Les projets du studio vivent dans le navigateur (IndexedDB). Un objet projet,
ou simplement son document complet, se charge de la même façon :

\`\`\`js
const planet = Planet.fromJSON(project);
\`\`\`

Les jeux de paramètres enregistrés par d’anciennes versions du studio sont
migrés automatiquement. La forme est conservée, et les clés d’apparence sont
mises à niveau vers le modèle de rendu actuel.

## Aller-retour

\`planet.serialize()\` renvoie la même forme \`{ app, version: 2, mode, params, terrain }\`
que l’export du studio. Vous pouvez la stocker, l’envoyer et la restaurer avec
\`Planet.fromJSON()\`.

## Graphes de nœuds de hauteur

La source du terrain et le type d’astre sont indépendants. \`params.mode\`
sélectionne Planète, Gaz ou Étoile ; \`terrain.mode\` sélectionne \`procedural\`,
\`nodes\` ou \`simulated\`. Changer de type d’astre conserve le graphe tellurique. Les nœuds
évaluent un champ de hauteur sur des directions normalisées de la sphère
locale ; la hauteur finale est bornée à \`[0, 1]\` et le rayon de la surface vaut
\`radius + height * heightScale\`.

\`\`\`js
import { Planet, createRecipe, validateGraph } from 'procedural-planets';

const graph = createRecipe('two-noises');
const result = validateGraph(graph);
if (!result.valid) throw new Error(result.diagnostics[0].message);
const planet = new Planet({ seed: 42, terrain: { mode: 'nodes', graph } });

// Fournissez le renderer pour valider la compilation du shader avant de modifier la planète.
const applied = await planet.setTerrainGraph(createRecipe('noise-remap'), { renderer });
if (!applied.ok) console.error(applied.diagnostics);
\`\`\`

Les autres recettes sont \`current\` (une copie fidèle des paramètres de terrain
classiques), \`noise-remap\` et \`two-noises\`. Les types de nœuds disponibles sont
\`currentTerrain\`, \`noise3d\`, \`constant\`, \`mix\`, \`remap\` et \`heightOutput\`. Le
graphe est du JSON simple :
\`{ format: 'procedural-planets-height-graph', version: 1, nodes, edges, outputId }\`.
Les nœuds contiennent \`id\`, \`type\`, \`params\` ; les connexions contiennent \`id\`,
\`source\`, \`sourcePort\`, \`target\`, \`targetPort\`. La bibliothèque publique ne
dépend pas de React Flow.

La version 2 du schéma du studio ajoute \`terrain\` et \`editor\` à côté de
\`params\`. \`terrain.graph\` est le dernier graphe appliqué et validé.
\`editor.draftGraph\` peut contenir des connexions incomplètes ; les positions,
noms d’affichage, groupes et la vue sont aussi stockés dans \`editor\`.
L’enregistrement et la réouverture conservent les deux états, et le runtime
ignore l’éditeur. Les données importées invalides ou non prises en charge
restent disponibles pour être récupérées. Les anciens projets migrent vers le
terrain procédural sans changer la valeur de leurs paramètres.

Le JSON d’exécution, les pré-calculs de meshes, les archives ZIP et les exports
GLB n’utilisent que l’état appliqué. Les exports capturent un instantané
cohérent avant l’empaquetage asynchrone : modifier la planète en direct pendant
un export ne change ni son mesh ni son préréglage. Les préréglages du ZIP
incluent la configuration complète du terrain ; les brouillons de l’éditeur en
sont exclus. Les projets cloud conservent les graphes appliqués et les
brouillons dans la limite existante de 1 Mo.

L’[exemple autonome](../../examples/node-graph.html) montre la construction, la
sérialisation et le passage du terrain procédural au terrain par nœuds via
l’API publique.

## Terrain simulé

Une planète dans le mode de terrain **Simulé** du studio stocke les réglages
de sa simulation dans \`terrain.simulation\` (\`{ ...settings, key }\`). Ses cartes
pèsent des mégaoctets, ce ne sont pas des paramètres : elles sont conservées
sur l’appareil, pas dans le projet ni dans le JSON de préréglage. Le bouton de
téléchargement de la section Simulation les enregistre dans un fichier
\`.ppsim\`, que le package charge tel quel :

\`\`\`js
import { Planet, SIM_SEA_LEVEL } from 'procedural-planets';

const maps = await (await fetch('planet.ppsim')).arrayBuffer();
const planet = new Planet({ seaLevel: SIM_SEA_LEVEL, terrain: { mode: 'simulated' }, simulation: maps });
\`\`\`

**Utiliser en code** écrit ce code de chargement avec l’instantané de la
planète. Sans le fichier, \`simulatePlanet(terrain.simulation)\` recalcule les
mêmes cartes. Voir [terrain simulé](simulation.md).

## Création de peinture

La pile de création tellurique est **Terrain procédural / par nœuds → Calque de
peinture → Surface finale de la planète**. Les nœuds ne contiennent jamais de
modifications de peinture, et changer la base conserve le champ de hauteur
signé et les influences de matériaux séparés.

Appuyez sur **P**, ou choisissez **Peinture** dans la barre d’outils du Studio.
La vue reste active : glisser avec le bouton gauche peint, glisser avec le
bouton droit fait orbiter, la molette zoome, et Maj + molette change le rayon
du pinceau. Échap/P ferme le mode Peinture en gardant tous les calques actifs.
Ctrl/Cmd + Z annule un trait complet ; Ctrl/Cmd + Maj + Z le rétablit. Les
réglages du pinceau sont temporaires et ne créent pas d’entrée dans
l’historique du document.

Sculpter élève ou abaisse l’élévation radiale. Lisser fait la moyenne des
élévations **finales** environnantes et n’écrit qu’un décalage de peinture
compensatoire. Aplanir vise \`rayon de la planète + élévation\` ; **Prendre la
hauteur actuelle** échantillonne la prochaine surface cliquée. La peinture de
matériaux mélange les couleurs existantes Côte/fond marin, Sable/désert,
Herbe/végétation, Roche et Neige/glace. Peindre un matériau de fond marin ne
retire pas la coquille océanique de la planète. Effacer retire
progressivement la hauteur peinte et les influences de matériaux. **Effacer les
calques peints** demande confirmation avant d’effacer uniquement la peinture,
et peut être annulé.

Les pinceaux Rond, Ellipse, Organique, Dispersion et Ruban partagent la taille,
l’intensité, l’atténuation, l’espacement et (pour Ellipse/Ruban) la rotation. La
taille est un rayon géodésique en unités locales de la planète, avec un minimum
basé sur la résolution du champ. Tous les pinceaux utilisent des directions
normalisées de la sphère et un repère tangent local, y compris au passage des
pôles et des arêtes du cube. Le contour suit le terrain réellement déplacé.

Les documents modifiables et les préréglages d’exécution conservent désormais
\`paint\` séparément de \`editor\`. L’enregistrement automatique, le changement de
projet, le rechargement du navigateur, l’import/export \`.ppplanet\`, le JSON des
projets cloud, \`Planet.fromJSON()\` et les clones conservent exactement le champ
Float32. Des tuiles compressées et creuses évitent de gigantesques tableaux JSON
de pixels et des échantillons de pointeur redondants. La **limite de 1 Mo par
projet** de l’API cloud s’applique toujours : des champs complexes très peints
peuvent l’atteindre ; les fichiers locaux modifiables n’ont pas cette limite.
L’annulation ne conserve des instantanés compressés qu’aux limites d’actions
stables.

Le Studio utilise 256 quads par face du cube. Le détail est limité par cette
résolution d’échantillonnage et par le LOD du mesh de la vue ou de l’export. Les
envois au GPU ne concernent que les faces modifiées, au plus une fois par
image. Le déplacement du terrain évalue déjà le champ dans chaque chunk de LOD :
peindre ne régénère ni l’atmosphère, ni les nuages, ni l’océan, ni les shaders.
`,Aa=`# Terrain simulé

Une troisième source pour le relief d’une planète tellurique, à côté du terrain
de bruit (\`procedural\`) et du graphe de nœuds (\`nodes\`) : une **simulation** de
l’histoire de la planète. Les plaques tectoniques dérivent, entrent en
collision et se déchirent pendant des centaines de millions d’années ; les
rivières creusent ensuite le relief ; les vents et la pluie fixent le climat et
les biomes. La simulation est lente (quelques secondes) et ne tourne qu’une
fois. Son résultat est un jeu de cartes, le **bake** : une planète tirée d’un
bake se charge aussi vite que n’importe quelle autre. Toutes les fonctions et
tous les types sont listés dans la
[référence de l’API](api.md#simulated-terrain).

\`\`\`js
import { Planet, simulatePlanet, SIM_SEA_LEVEL } from 'procedural-planets';

const { bake, encoded } = await simulatePlanet({ seed: 42, plates: 12, duration: 600 });

const planet = new Planet({
  seaLevel: SIM_SEA_LEVEL,
  terrain: { mode: 'simulated' },
  simulation: bake,
});
scene.add(planet);

// plus tard : stockez \`encoded\` (un Uint8Array, environ 1 Mo) et sautez la simulation
const again = new Planet({ seaLevel: SIM_SEA_LEVEL, terrain: { mode: 'simulated' }, simulation: encoded });
\`\`\`

## Réglages

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| \`seed\` | \`1337\` | entier | Tout en découle : les mêmes réglages donnent la même planète. |
| \`plates\` | \`12\` | 4 – 24 | Plaques tectoniques au départ. Elles fusionnent et se déchirent en chemin. |
| \`duration\` | \`600\` | 50 – 3000 | Temps simulé, en millions d’années. |
| \`land\` | \`0.3\` | 0.08 – 0.7 | Part de la surface au-dessus de la mer (le niveau de la mer suit la croûte). |
| \`plateSpeed\` | \`1\` | 0.3 – 2.5 | 1 = les plaques de la Terre, quelques centimètres par an. |
| \`erosion\` | \`1\` | 0 – 2.5 | Force avec laquelle les rivières et les intempéries usent le relief. |
| \`temperature\` | \`0\` | −25 – 25 | Décalage global, en degrés C (Terre = 0). |
| \`rainfall\` | \`1\` | 0.2 – 2.5 | 1 = les précipitations moyennes de la Terre. |
| \`quality\` | \`'standard'\` | \`draft\`, \`standard\`, \`high\` | Résolution des plaques et des cartes (512×256, 1024×512, 2048×1024). |

\`normalizeSimSettings(input)\` complète et borne un objet de réglages ;
\`simulationKey(input)\` est l’identité de son résultat (à utiliser comme clé de
cache).

## Ce qui est simulé

1. **Les plaques.** Des plaques rigides transportent leur croûte autour de la
   sphère. Là où elles s’écartent, un nouveau plancher océanique se forme et
   s’enfonce en vieillissant (dorsales, plaines abyssales). Là où elles se
   rencontrent, le plancher océanique plonge sous l’autre plaque : une fosse,
   et au-dessus un arc volcanique ou une cordillère. Les continents sont trop
   légers pour plonger : ils se heurtent en hautes chaînes, puis se soudent en
   une seule plaque. Les grands continents finissent par se déchirer. Les
   points chauds laissent des chapelets d’îles.
2. **Le relief.** La croûte est affinée à la résolution des cartes, puis les
   rivières l’entaillent : la pluie est conduite vers la mer en suivant la
   pente (les lacs se remplissent et débordent) et la loi de puissance du
   courant creuse les vallées, pendant que la croûte continue de s’élever.
3. **Le climat.** La température vient de la latitude, de l’altitude et de la
   distance à la mer ; trois ceintures de vents par hémisphère portent
   l’humidité des mers chaudes vers l’intérieur des terres ; les versants au
   vent reçoivent la pluie, les versants sous le vent restent dans son ombre.
4. **Les biomes** découlent de la température et de la pluie : le shader de
   surface lit le climat simulé au lieu d’en déduire un de la latitude, si bien
   que déserts, forêts, calottes et couvert d’arbres se placent là où la
   simulation les a mis.

## Lancer une simulation

\`simulatePlanet(settings, options)\` s’exécute sur le fil appelant, par courtes
tranches, pour que la page reste réactive :

\`\`\`js
const controller = new AbortController();
const result = await simulatePlanet(settings, {
  onProgress: ({ phase, progress, t }) => bar.value = progress,   // t : millions d’années
  onFrame: (frame) => planet.setSimulation(frame),                // regarder la planète se former
  signal: controller.signal,                                      // se résout avec null si annulé
});
if (result) planet.setSimulation(result.bake);
\`\`\`

Pour ne rien coûter au fil principal, déroulez le générateur dans un Web
Worker. Le point d’entrée \`procedural-planets/simulation\` contient la
simulation seule (ni three.js, ni moteur, ni DOM), le worker reste donc
léger ; il tourne aussi dans Node.js, pour simuler des planètes à l’avance :

\`\`\`js
// worker.js
import { runSimulation } from 'procedural-planets/simulation';
onmessage = ({ data }) => {
  for (const event of runSimulation(data)) postMessage(event);
};
\`\`\`

Les événements sont \`{ type: 'progress', phase, progress, t }\`, \`{ type:
'frame', frame }\` (les images clés de la chronologie, à la résolution de la
grille des plaques) et enfin \`{ type: 'done', bake, encoded, events }\`.

## Images et bakes

Une image est un jeu de cartes latitude / longitude (ligne 0 au pôle sud,
colonne 0 à la longitude −180°) :

| Champ | Type | Contenu |
|---|---|---|
| \`elevation\` | \`Int16Array\` | km × 2000, niveau de la mer à 0 |
| \`ruggedness\` | \`Uint8Array\` | à quel point la croûte est plissée (règle le relief plus fin que les cartes) |
| \`climate\` | \`Uint8Array\` RGBA | température au niveau de la mer, indice d’humidité, continentalité, force des rivières |
| \`precip\` | \`Uint8Array\` | précipitations, codées en racine carrée |
| \`plates\`, \`boundaries\` | \`Uint8Array\` | identifiant de plaque ; 0 aucune, 1 convergente, 2 divergente, 3 transformante |
| \`rivers\` | \`Float32Array\` | bakes uniquement : le réseau de rivières, 8 valeurs par tronçon (voir plus bas) |
| \`stats\` | objet | \`land\`, \`ice\`, \`peak\`, \`deep\`, \`meanTemp\`, \`landRain\`, \`plates\` |

Le bake est la dernière image en pleine résolution, avec \`key\`, \`settings\` et
\`events\` (collisions, rifts). \`encodeSimBake(bake)\` le compresse en un seul
\`Uint8Array\` ; \`decodeSimBake(bytes)\` le restaure. \`frameBiomes(frame)\` donne
un identifiant de biome par texel (un indice dans \`SIM_BIOMES\`).

Les rivières d’un bake sont des courbes, pas des texels : chaque cellule qui
recueille assez d’eau donne un tronçon, une courbe de Bézier quadratique sur
la sphère (longitude et latitude en radians de son extrémité amont, de son
point de contrôle et de son extrémité aval, puis sa force de 0 à 1 aux deux
bouts). Les tronçons se raccordent bout à bout avec la même tangente : une
rivière est une seule ligne lisse. \`riverSegments(bake.rivers)\` les aplatit
en morceaux droits, en degrés, pour une carte ou votre propre géométrie.

## Sur la planète

- \`planet.setSimulation(data)\` accepte un bake, ses octets encodés, une image
  clé ou \`null\`. Les cartes sont remplacées sur place : aucun shader n’est
  recompilé, les images clés peuvent donc être rejouées comme une animation.
- \`terrain: { mode: 'simulated', simulation: { ...settings, key } }\` note d’où
  viennent les cartes. Les cartes elles-mêmes ne font **pas** partie de
  \`planet.serialize()\` : gardez le bake encodé à côté du JSON, ou relancez la
  simulation à partir des réglages.
- Les rivières sont dessinées comme de l’eau : un ruban qui suit exactement
  les courbes à tout niveau de zoom, avec des hauts-fonds le long des berges,
  le reflet du soleil, un lit creusé dans le relief, de petits méandres et
  aucun arbre dans le courant. \`riverWidth\` règle leur largeur (1 = à
  l’échelle de la simulation, 0 = aucune rivière).
- \`biomeNatural\` (0 – 1) fond les couleurs des biomes les unes dans les
  autres, éclaircit la végétation avec la sécheresse et l’altitude, varie les
  déserts et retire le liseré d’écume autour des côtes lointaines. Le studio
  l’active avec le mode simulé.
- Réglez \`seaLevel\` sur \`SIM_SEA_LEVEL\` (0.4) : les cartes y placent la mer.
  Le relief est à l’échelle (15 km par unité de hauteur) : une \`waterClarity\`
  autour de 0.02 évite que les plateaux continentaux se voient à travers l’eau.
- \`octaves\`, \`persistence\` et \`lacunarity\` façonnent le relief plus fin que les
  cartes (une fractale à crêtes, forte sur la croûte plissée, faible en
  plaine). Les paramètres de bruit du terrain procédural ne sont pas utilisés.
- Tout le reste fonctionne comme sur n’importe quelle planète : eau, nuages,
  atmosphère, arbres, calques de peinture, \`bakePlanet\`, la marche en surface.

## Enregistrer et charger

Une planète simulée, ce sont deux choses : son JSON (les paramètres, et les
réglages de la simulation dans \`terrain.simulation\`) et ses cartes. Stockez
les cartes dans un fichier à côté du JSON. Le studio fait de même : le bouton
de téléchargement de **Terrain → Simulé** les enregistre dans un fichier
\`.ppsim\`, les octets que donne \`encodeSimBake()\` et que prend
\`setSimulation()\`.

\`\`\`js
import { Planet, encodeSimBake, simulatePlanet } from 'procedural-planets';

// enregistrer : le JSON de la planète et, à côté, ses cartes
const json = JSON.stringify(planet.serialize());
const bytes = encodeSimBake(planet.simulation);

// charger
const maps = await (await fetch('planet.ppsim')).arrayBuffer();
const restored = Planet.fromJSON(json, { simulation: maps });

// pas de cartes sous la main : les réglages redonnent la même planète
const { bake } = await simulatePlanet(restored.terrain.simulation);
restored.setSimulation(bake);
\`\`\`

Une planète en mode \`simulated\` sans cartes est dessinée comme un monde océan
vide jusqu’à l’appel de \`setSimulation()\`.

## Limites

- Le résultat dépend de détails en virgule flottante des fonctions
  mathématiques du moteur JavaScript : les mêmes réglages peuvent donner une
  planète différente dans un autre navigateur. Livrez le bake encodé quand la
  planète exacte compte.
- Le climat est une moyenne annuelle : ni saisons, ni courants océaniques.
- Les nuages et les systèmes météo ne sont pas pilotés par le climat simulé.
`,qa=[{id:"start",title:"Get started"},{id:"guides",title:"Guides"},{id:"reference",title:"Reference"}],M=[{id:"overview",group:"start",title:"Overview",component:"overview",summary:"What the package does and a live quick start"},{id:"playground",group:"start",title:"Playground",component:"playground",summary:"Edit and run code in your browser"},{id:"getting-started",group:"start",title:"Getting started",file:"getting-started",source:ga,summary:"Install, the three usage tiers, your first planet"},{id:"examples",group:"start",title:"Examples",component:"examples",summary:"Runnable pages that use the package"},{id:"embedding",group:"guides",title:"Embedding guide",file:"embedding",source:fa,summary:"Render order, depth, tone mapping, EffectComposer, scale, performance"},{id:"weather",group:"guides",title:"Weather",file:"weather",source:wa,summary:"Storms, hurricanes, rain fronts and lightning"},{id:"simulation",group:"guides",title:"Simulated terrain",file:"simulation",source:Pa,summary:"Plate tectonics, erosion and climate, simulated once and drawn from baked maps"},{id:"addons",group:"guides",title:"Addons",file:"addons",source:ka,summary:"Optional features fetched on demand: loading, eager bundling, switching off"},{id:"baking",group:"guides",title:"Baking and export",file:"baking",source:xa,summary:"bakePlanet, glTF and ZIP export"},{id:"studio-interop",group:"guides",title:"Studio interop",file:"studio-interop",source:Sa,summary:"Load studio projects and exports in code"},{id:"api",group:"reference",title:"API reference",file:"api",source:ba,summary:"Planet, PlanetRenderer, PlanetViewer, bakePlanet, PlanetPass, simulatePlanet"},{id:"parameters",group:"reference",title:"Parameters",component:"parameters",file:"parameters",source:ya,summary:"Every parameter, with a live preview"},{id:"presets",group:"reference",title:"Presets",component:"presets",file:"presets",source:va,summary:"The built-in looks"}],Da="overview",za={fr:{"getting-started":Ra,embedding:ja,api:Ta,weather:La,baking:Ea,"studio-interop":Ca,simulation:Aa}};function An(n,e){const t=n.file?za[e]?.[n.file]:null;return t?{source:t,reference:n.source,file:`${e}/${n.file}`,translated:!0}:{source:n.source,reference:null,file:n.file,translated:e==="en"}}const Ba=new Map(M.filter(n=>n.file).map(n=>[n.file,n.id])),Oa=Object.assign({"../../docs/images/arid.webp":da,"../../docs/images/gas-giant.webp":ua,"../../docs/images/solar-system.png":ca,"../../docs/images/star.webp":pa,"../../docs/images/studio.webp":ma,"../../docs/images/terran.webp":ha}),We=n=>M.find(e=>e.id===n)??null;function q(n,e){return`#/docs/${n}${e?`/${encodeURIComponent(e)}`:""}`}function ve(n=window.location.hash){const[,e="",t=""]=n.replace(/^#\/?/,"").split("?")[0].split("/");return{page:We(e)?e:Da,anchor:t?decodeURIComponent(t):""}}const qn=n=>`${qe}/blob/main/docs/${n}.md`;function Ga(n){return{resolveHref(e=""){if(/^(https?:|mailto:)/i.test(e))return{href:e,internal:!1};if(e.startsWith("#"))return{href:q(n,e.slice(1)),internal:!0};const t=e.replace(/^(\.\.?\/)+/,""),r=/^([\w-]+)\.md(?:#(.*))?$/.exec(t);if(r){const i=Ba.get(r[1]);return i?{href:q(i,r[2]),internal:!0}:{href:qn(r[1])+(r[2]?`#${r[2]}`:""),internal:!1}}const a=/^examples\/(.*)$/.exec(t);return a?{href:`/examples/${a[1]}`,internal:!1}:{href:`${qe}/blob/main/${t}`,internal:!1}},resolveImage(e=""){const t=e.replace(/^(\.\.?\/)+/,"");return Oa[`../../docs/${t}`]??e}}}const Ve="https://cdn.jsdelivr.net/npm",re=`${Ve}/procedural-planets@${hn}`,we=`${Ve}/three@0.${et}`,Dn={imports:{three:`${we}/build/three.module.js`,"three/":`${we}/`,"three/addons/":`${we}/examples/jsm/`,fflate:`${Ve}/fflate@0.8.3/esm/browser.js`,"procedural-planets":`${re}/dist/lib/procedural-planets.js`,"procedural-planets/export":`${re}/dist/lib/export.js`,"procedural-planets/simulation":`${re}/dist/lib/simulation.js`}},Na=n=>`
(() => {
  const send = (type, args) => parent.postMessage({ __playground: ${JSON.stringify(n)}, type, args }, '*');
  const describe = (value) => {
    if (typeof value === 'string') return value;
    if (value instanceof Error) return value.stack || String(value);
    if (value && typeof value === 'object') {
      try {
        const seen = new WeakSet();
        const text = JSON.stringify(value, (key, item) => {
          if (item && typeof item === 'object') {
            if (item.isObject3D || item.isMaterial || item.isBufferGeometry) return '[' + (item.type || item.constructor.name) + ']';
            if (seen.has(item)) return '[circular]';
            seen.add(item);
          }
          return typeof item === 'function' ? '[function]' : item;
        });
        return text && text.length > 2000 ? text.slice(0, 2000) + '…' : text;
      } catch { return '[' + (value.constructor?.name || 'object') + ']'; }
    }
    return String(value);
  };
  for (const level of ['log', 'info', 'warn', 'error']) {
    const original = console[level].bind(console);
    console[level] = (...args) => { send(level, args.map(describe)); original(...args); };
  }
  window.__playgroundSend = send;
  window.__playgroundOffset = __OFFSET__;
  addEventListener('error', (event) => {
    const line = event.lineno ? event.lineno - window.__playgroundOffset : 0;
    send('error', [(event.message || 'Error') + (line > 0 ? ' (line ' + line + ')' : '')]);
  });
  addEventListener('unhandledrejection', (event) => send('error', [describe(event.reason)]));
})();`;function _a(n,e){const t=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  html, body { margin: 0; height: 100%; overflow: hidden; background: #000; color: #c9d1dc; font: 13px system-ui, sans-serif; }
  #app { position: fixed; inset: 0; }
  #app > canvas { display: block; }
</style>
<script type="importmap">${JSON.stringify(Dn)}<\/script>
<script>${Na(e)}<\/script>
</head>
<body>
<div id="app"></div>
<script type="module" onerror="__playgroundSend('error', ['A module failed to load. Check the import names and your network connection.'])">
`,r=t.split(`
`).length-1,a=n.replace(/<\/script/gi,"<\\/script");return`${t.replace("__OFFSET__",String(r))}${a}
window.__playgroundSend('ready', []);
<\/script>
</body>
</html>`}function Ma(n){return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>procedural-planets</title>
<style>
  html, body { margin: 0; height: 100%; overflow: hidden; background: #000; }
  #app { position: fixed; inset: 0; }
</style>
<script type="importmap">
${JSON.stringify(Dn,null,2)}
<\/script>
</head>
<body>
<div id="app"></div>
<script type="module">
${n.replace(/<\/script/gi,"<\\/script")}
<\/script>
</body>
</html>
`}function zn(n){const e=nt(tt(n),{level:9});let t="";for(const r of e)t+=String.fromCharCode(r);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Ia(n){try{const e=n.replace(/-/g,"+").replace(/_/g,"/"),t=atob(e+"=".repeat((4-e.length%4)%4)),r=Uint8Array.from(t,a=>a.charCodeAt(0));return at(st(r))}catch{return null}}function Ke(n){return`#/docs/playground?code=${zn(n)}`}function Bn(n=window.location.hash){const e=n.split("?")[1];if(!e)return null;const t=new URLSearchParams(e).get("code");return t?Ia(t):null}const xe=`const app = document.getElementById('app');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 1, 1e6);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

function resize() {
  renderer.setSize(app.clientWidth, app.clientHeight);
  camera.aspect = app.clientWidth / app.clientHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();`,J=[{id:"viewer",title:"PlanetViewer",description:"A planet on a page in a few lines",code:`import { PlanetViewer } from 'procedural-planets';

const viewer = new PlanetViewer({
  container: document.getElementById('app'),
  planet: { preset: 'terran', seed: 42 },
});

// change anything live
viewer.planet.set({ seaLevel: 0.55, cloudCoverage: 0.6 });
console.log('seed', viewer.planet.params.seed, '· sea level', viewer.planet.get('seaLevel'));
`},{id:"scene",title:"Planet in your scene",description:"Planet + PlanetRenderer next to ordinary meshes",code:`import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Planet, PlanetRenderer } from 'procedural-planets';

${xe}
camera.position.set(2600, 900, 5200);

// a star lights the planet; ordinary meshes get an ordinary light
const sun = new Planet({ type: 'star', preset: 'sun', radius: 2500 });
sun.position.set(90000, 14000, 40000);
const earth = new Planet({ preset: 'terran', seed: 2024, lightSource: sun });
scene.add(sun, earth);

const light = new THREE.DirectionalLight(0xfff4e0, 2.5);
light.position.copy(sun.position);
scene.add(light, new THREE.AmbientLight(0x223344, 0.4));

// a moon that passes in front of and behind the planet
const moon = new THREE.Mesh(
  new THREE.SphereGeometry(320, 48, 24),
  new THREE.MeshStandardMaterial({ color: 0x9a948c, roughness: 0.95 }),
);
scene.add(moon);

const planets = new PlanetRenderer(renderer);
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const delta = clock.getDelta();
  const t = clock.elapsedTime * 0.25;
  moon.position.set(Math.cos(t) * 3400, 300, Math.sin(t) * 3400);
  controls.update();
  renderer.render(scene, camera);          // your scene first...
  planets.render(scene, camera, { delta }); // ...then the planets, depth-tested
});
`},{id:"system",title:"Star system",description:"A star, a terrestrial planet and a ringed giant",code:`import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Planet, PlanetRenderer } from 'procedural-planets';

${xe}
camera.position.set(0, 9000, 26000);

const star = new Planet({ type: 'star', preset: 'redGiant', radius: 3000 });
const rocky = new Planet({ preset: 'desert', seed: 7, radius: 1200, lightSource: star });
const giant = new Planet({ preset: 'ringed', seed: 3, radius: 2600, lightSource: star });
scene.add(star, rocky, giant);

const planets = new PlanetRenderer(renderer);
// compile and bake everything before the first frame (no pop-in)
const start = performance.now();
await planets.prepare(scene, camera);
console.log(\`ready in \${Math.round(performance.now() - start)} ms\`);

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const delta = clock.getDelta();
  const t = clock.elapsedTime;
  rocky.position.set(Math.cos(t * 0.2) * 9000, 0, Math.sin(t * 0.2) * 9000);
  giant.position.set(Math.cos(t * 0.08 + 2) * 17000, 0, Math.sin(t * 0.08 + 2) * 17000);
  controls.update();
  renderer.render(scene, camera);
  planets.render(scene, camera, { delta });
});
`},{id:"weather",title:"Weather scripting",description:"Storms, a hurricane and lightning events",code:`import { PlanetViewer, latLonToDirection } from 'procedural-planets';

const viewer = new PlanetViewer({
  container: document.getElementById('app'),
  planet: { preset: 'ocean', seed: 12, stormCount: 0, hurricaneCount: 0 },
});
const planet = viewer.planet;

// a hurricane spinning up and drifting west
planet.weather.add({ type: 'hurricane', lat: 18, lon: 30, radius: 11, heading: 280, speed: 0.04 });

// a storm that builds over 6 s, rages, then dissipates over 10 s
planet.weather.add({ type: 'storm', lat: -8, lon: 60, radius: 6, duration: 60, fadeIn: 6, fadeOut: 10 });

// every strike is an event
let strikes = 0;
planet.addEventListener('lightning', (event) => {
  if (++strikes % 5 === 0) console.log(\`\${strikes} strikes, last intensity \${event.intensity.toFixed(2)}\`);
});

// gameplay query: is it raining at 18°N 30°E?
setInterval(() => {
  const { rain, hurricane } = planet.weather.sample(latLonToDirection(18, 30));
  console.log(\`rain \${rain.toFixed(2)} · hurricane \${hurricane.toFixed(2)}\`);
}, 4000);
`},{id:"transitions",title:"Transitions",description:"Glide parameters over time",code:`import { PlanetViewer } from 'procedural-planets';

const viewer = new PlanetViewer({
  container: document.getElementById('app'),
  planet: { preset: 'terran', seed: 9 },
});
const planet = viewer.planet;

const looks = [
  { seaLevel: 0.7, tempBias: 0.2, cloudCoverage: 0.75 },   // flooded and cloudy
  { seaLevel: 0.25, tempBias: 0.8, cloudCoverage: 0.2 },   // dry and hot
  { seaLevel: 0.45, tempBias: -0.7, cloudCoverage: 0.55 }, // ice age
];

let i = 0;
setInterval(() => {
  const look = looks[i++ % looks.length];
  console.log('transition to', look);
  planet.transition(look, { duration: 4 });
}, 6000);
`},{id:"baked",title:"Baked planets",description:"bakePlanet(): standard meshes lit by your lights",code:`import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { bakePlanet } from 'procedural-planets';

${xe}
camera.position.set(0, 3000, 15000);

const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(-1, 0.4, 0.6);
scene.add(light, new THREE.AmbientLight(0x404a60, 0.35));

const specs = [
  { preset: 'terran', seed: 11, x: -6500 },
  { preset: 'lava', seed: 4, x: -2200 },
  { preset: 'iceGiant', seed: 3, x: 2600, radius: 1500 },
  { preset: 'moon', seed: 8, x: 6500, radius: 1100 },
];
const bodies = [];
for (const { x, ...options } of specs) {
  const body = await bakePlanet(renderer, { ...options, meshResolution: 96, textureSize: 512 });
  body.position.x = x;
  scene.add(body);
  bodies.push(body);
  console.log('baked', options.preset);
}

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const delta = clock.getDelta();
  for (const body of bodies) body.rotation.y += delta * 0.1;
  controls.update();
  renderer.render(scene, camera);
});
`}],Ee=J[0];function Je(n){return`import { PlanetViewer } from 'procedural-planets';

const viewer = new PlanetViewer({
  container: document.getElementById('app'),
  planet: {
${n.map(([t,r])=>`    ${t}: ${r},`).join(`
`)}
  },
});
`}const $a=[{label:"npm",lang:"sh",code:"npm install procedural-planets three"},{label:"pnpm",lang:"sh",code:"pnpm add procedural-planets three"},{label:"yarn",lang:"sh",code:"yarn add procedural-planets three"},{label:"Import map",lang:"html",code:`<script type="importmap">
{ "imports": {
  "three": "https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js",
  "three/examples/jsm/": "https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/",
  "fflate": "https://cdn.jsdelivr.net/npm/fflate@0.8.3/esm/browser.js",
  "procedural-planets": "https://cdn.jsdelivr.net/npm/procedural-planets/dist/lib/procedural-planets.js"
} }
<\/script>`}],sn=[{name:"terran",label:"Terran"},{name:"desert",label:"Desert"},{name:"ice",label:"Ice"},{name:"lava",label:"Lava"},{name:"ringed",label:"Ringed"},{name:"iceGiant",label:"Ice Giant"},{name:"sun",label:"Sun"},{name:"redGiant",label:"Red Giant"}],Ua=[{icon:In,title:"Planet + PlanetRenderer",text:"The full live render composited into your own three.js frame, depth-tested against your meshes.",use:"Hero planets, anything the camera gets close to",href:q("embedding"),code:`const planet = new Planet({ preset: 'terran' });
scene.add(planet);
const planets = new PlanetRenderer(renderer);

renderer.setAnimationLoop(() => {
  renderer.render(scene, camera);
  planets.render(scene, camera);
});`},{icon:ct,title:"PlanetViewer",text:"A ready-made canvas with a camera, orbit controls, a starfield and one planet.",use:"A planet on a web page, previews, configurators",href:q("api","planetviewer"),code:`const viewer = new PlanetViewer({
  container: document.getElementById('planet'),
  planet: { preset: 'desert', seed: 7 },
});`},{icon:lt,title:"bakePlanet()",text:"Plain meshes with baked textures and MeshStandardMaterial, lit by your lights.",use:"Distant planets, many planets, mobile, glTF export",href:q("baking"),code:`const moon = await bakePlanet(renderer, {
  preset: 'moon', radius: 500, textureSize: 1024,
});
scene.add(moon);`}],Ha=[{icon:$n,title:"Terrestrial planets",text:"GPU terrain on a quadtree LOD, climate biomes, analytic oceans, volumetric clouds, atmospheric scattering."},{icon:Un,title:"Weather",text:"Storms, hurricanes and rain fronts that form, travel and dissipate, with lightning, all scriptable."},{icon:De,title:"Gas giants",text:"Belts, zones and jets, storms and a great spot, rings with shadows."},{icon:ze,title:"Stars",text:"Blackbody colour, granulation, sunspots, prominences, a corona and bloom."},{icon:Hn,title:"Deterministic",text:"The same seed and parameters always give the same body: a planet is a small object you can save and share."},{icon:Be,title:"Made for three.js",text:"Planets are Object3Ds: add, move and parent them. ESM, TypeScript declarations, three ≥ 0.160."}];function Fa({onOpenInStudio:n}){O();const[e,t]=h.useState("terran"),[r,a]=h.useState(42),i=h.useMemo(()=>({preset:e,seed:r}),[e,r]),o=sn.find(c=>c.name===e)?.label??e,l=`import { PlanetViewer } from 'procedural-planets';

const viewer = new PlanetViewer({
  container: document.getElementById('planet'),
  planet: { preset: '${e}', seed: ${r} },
});`;return s.jsxs("div",{className:"docs-overview",children:[s.jsxs("header",{className:"docs-hero",children:[s.jsxs("span",{className:"docs-version",children:["procedural-planets v",hn]}),s.jsx("h1",{children:u("Procedural planets for three.js")}),s.jsx("p",{children:u("Planets, gas giants and stars created from code and dropped into your own scene: GPU terrain with LOD, volumetric clouds, analytic oceans and physically based atmospheres.")}),s.jsxs("div",{className:"docs-hero-actions",children:[s.jsxs("a",{className:"docs-btn",href:q("getting-started"),children:[u("Get started")," ",s.jsx(Se,{size:14,"aria-hidden":!0})]}),s.jsx("a",{className:"docs-btn ghost",href:q("api"),children:u("API reference")}),s.jsxs("a",{className:"docs-btn ghost",href:"https://www.npmjs.com/package/procedural-planets",target:"_blank",rel:"noopener noreferrer",children:["npm ",s.jsx(Q,{size:12,"aria-hidden":!0})]})]})]}),s.jsxs("section",{className:"docs-section",children:[s.jsx("h2",{id:"install",children:u("Install")}),s.jsx("p",{children:u("The package needs WebGL2 and three.js 0.160 or newer as a peer dependency. It is ESM-only and ships TypeScript declarations.")}),s.jsx(W,{tabs:$a})]}),s.jsxs("section",{className:"docs-section",children:[s.jsx("h2",{id:"try-it",children:u("Try it")}),s.jsx("p",{children:u("This preview is the package running in your browser. Pick a preset or roll a seed: the code below is all it takes.")}),s.jsxs("div",{className:"docs-try",children:[s.jsx(Fe,{planet:i}),s.jsxs("div",{className:"docs-try-side",children:[s.jsx("div",{className:"docs-chip-row",role:"group","aria-label":u("Preset"),children:sn.map(c=>s.jsx("button",{type:"button",className:c.name===e?"active":"","aria-pressed":c.name===e,onClick:()=>t(c.name),children:u(c.label)},c.name))}),s.jsx(W,{code:l,lang:"js"}),s.jsxs("div",{className:"docs-preview-actions",children:[s.jsxs("button",{type:"button",className:"docs-btn ghost",onClick:()=>a(Math.random()*1e5|0),children:[s.jsx(cn,{size:13,"aria-hidden":!0})," ",u("Random seed")]}),s.jsxs("a",{className:"docs-btn ghost",href:Ke(Je([["preset",`'${e}'`],["seed",String(r)]])),children:[s.jsx(pe,{size:13,"aria-hidden":!0})," ",u("Edit in Playground")]}),n&&s.jsxs("button",{type:"button",className:"docs-btn",onClick:()=>n(u(o),i),children:[s.jsx(Q,{size:13,"aria-hidden":!0})," ",u("Open in Studio")]})]})]})]})]}),s.jsxs("section",{className:"docs-section",children:[s.jsx("h2",{id:"three-ways-to-use-it",children:u("Three ways to use it")}),s.jsx("div",{className:"docs-tiers",children:Ua.map(({icon:c,title:d,text:p,use:v,href:f,code:y})=>s.jsxs("article",{className:"docs-tier",children:[s.jsxs("div",{className:"docs-tier-text",children:[s.jsxs("header",{children:[s.jsx(c,{size:17,"aria-hidden":!0}),s.jsx("h3",{children:d})]}),s.jsx("p",{children:u(p)}),s.jsx("small",{children:u(v)}),s.jsxs("a",{href:f,children:[u("Read the guide")," ",s.jsx(Se,{size:12,"aria-hidden":!0})]})]}),s.jsx(W,{code:y,lang:"js"})]},d))})]}),s.jsxs("section",{className:"docs-section",children:[s.jsx("h2",{id:"features",children:u("Features")}),s.jsx("div",{className:"docs-features",children:Ha.map(({icon:c,title:d,text:p})=>s.jsxs("div",{className:"docs-feature",children:[s.jsx(c,{size:18,"aria-hidden":!0}),s.jsx("strong",{children:u(d)}),s.jsx("span",{children:u(p)})]},d))})]})]})}const Wa=[{file:"viewer.html",title:"PlanetViewer",api:"PlanetViewer",text:"A planet on a page in a few lines, with a button for every preset."},{file:"embed-solar-system.html",title:"Planets in an existing scene",api:"Planet + PlanetRenderer",text:"A star, a planet and a ringed giant inside an ordinary three.js scene, with meshes occluding and occluded by them."},{file:"composer.html",title:"EffectComposer",api:"PlanetPass",text:"PlanetPass in an EffectComposer chain with bloom and OutputPass."},{file:"baked.html",title:"Baked planets",api:"bakePlanet()",text:"Static meshes with baked textures and standard materials, lit by scene lights."},{file:"node-graph.html",title:"Height node graph",api:"setTerrainGraph()",text:"Build a terrain from a height graph recipe, entirely in code."}];function Va(){return O(),s.jsxs("div",{className:"docs-examples",children:[s.jsxs("header",{className:"docs-page-head",children:[s.jsx("span",{className:"docs-eyebrow",children:u("Get started")}),s.jsx("h1",{children:u("Examples")}),s.jsx("p",{children:u("Each example is a single HTML page that imports procedural-planets exactly like your code would. Open one live, or read its source.")})]}),s.jsx("div",{className:"docs-example-grid",children:Wa.map(n=>s.jsxs("article",{className:"docs-example",children:[s.jsx("code",{className:"docs-example-api",children:n.api}),s.jsx("h2",{children:u(n.title)}),s.jsx("p",{children:u(n.text)}),s.jsxs("div",{className:"docs-example-links",children:[s.jsxs("a",{className:"docs-btn",href:`/examples/${n.file}`,target:"_blank",rel:"noopener noreferrer",children:[u("Open live")," ",s.jsx(Q,{size:12,"aria-hidden":!0})]}),s.jsxs("a",{className:"docs-btn ghost",href:`${qe}/blob/main/examples/${n.file}`,target:"_blank",rel:"noopener noreferrer",children:[s.jsx(pe,{size:13,"aria-hidden":!0})," ",u("Source")]})]})]},n.file))}),s.jsx("p",{className:"docs-note",children:u("To run them locally, clone the repository, run npm install and npm run dev, then open /examples/.")})]})}const Ka=n=>Math.round(n*1e4)/1e4;function fe(n){return typeof n=="string"?n:Array.isArray(n)?`#${n.slice(0,3).map(e=>Math.round(Math.min(1,Math.max(0,e))*255).toString(16).padStart(2,"0")).join("")}`:"#000000"}function On(n,e){return e==="color"?`'${fe(n)}'`:typeof n=="string"?`'${n}'`:typeof n=="number"?String(Ka(n)):Array.isArray(n)?JSON.stringify(n):String(n)}function Ja(n,e=""){if(!n.length)return"{}";const t=n.map(([a,i])=>`${a}: ${i}`),r=`{ ${t.join(", ")} }`;return r.length+e.length<=72?r:`{
${t.map(a=>`${e}  ${a},`).join(`
`)}
${e}}`}function Gn(n,{variable:e="planet",imports:t=!0}={}){return`${t?`import { Planet } from 'procedural-planets';

`:""}const ${e} = new Planet(${Ja(n)});`}const rn=[{id:"planet",label:"Terrestrial",icon:Be,options:{}},{id:"gas",label:"Gas giant",icon:De,options:{type:"gas"}},{id:"star",label:"Star",icon:ze,options:{type:"star"}}],Za=new Set(["mode","renderVersion","weatherSystems","renderResolution","upscaler"]),Qa=Object.entries(B).map(([n,e])=>({key:n,...e})),Ya=(n=1)=>Math.max(0,Math.min(4,-Math.floor(Math.log10(n)+1e-9)));function Xa(n){return n.type==="color"?fe(n.default):n.type==="array"?"[]":typeof n.default=="number"?String(Math.round(n.default*1e4)/1e4):String(n.default)}function es({entry:n,value:e,onChange:t}){if(Za.has(n.key))return s.jsx("span",{className:"docs-param-readonly",children:u("Set in code")});if(n.type==="boolean")return s.jsxs("label",{className:"docs-switch",children:[s.jsx("input",{type:"checkbox",checked:!!e,onChange:r=>t(r.target.checked),"aria-label":n.key}),s.jsx("span",{"aria-hidden":!0})]});if(n.type==="color")return s.jsx("input",{type:"color",className:"docs-color",value:fe(e),onChange:r=>t(r.target.value),"aria-label":n.key});if(n.type==="number"&&Number.isFinite(n.min)&&Number.isFinite(n.max)){const r=n.step??(n.max-n.min)/100;return s.jsxs("div",{className:"docs-range",children:[s.jsx("input",{type:"range",min:n.min,max:n.max,step:r,value:e,style:{"--p":`${Math.min(100,Math.max(0,(e-n.min)/(n.max-n.min||1)*100))}%`},onChange:a=>t(Number(a.target.value)),"aria-label":n.key}),s.jsx("output",{children:Number(e).toFixed(Ya(r))})]})}return s.jsx("span",{className:"docs-param-readonly",children:u("Set in code")})}function ns({anchor:n,onOpenInStudio:e}){const t=O(),r=B[n]?.domain,[a,i]=h.useState(r??"planet"),[o,l]=h.useState(""),[c,d]=h.useState({}),[p,v]=h.useState(!1),f=h.useRef(null),y=h.useRef(null),b=rn.find(m=>m.id===a);h.useEffect(()=>{if(!n||!B[n])return;i(B[n].domain),l(""),v(!1);const m=setTimeout(()=>{const j=document.getElementById(`param-${n}`);j?.scrollIntoView({block:"center"}),j?.classList.add("flash"),setTimeout(()=>j?.classList.remove("flash"),1600)},30);return()=>clearTimeout(m)},[n]);const g=h.useMemo(()=>{const m=o.trim().toLowerCase(),j=new Map;for(const w of Qa)w.domain===a&&(p&&!(w.key in c)||m&&![w.key,w.label,w.description,u(w.label),u(w.description),w.group,u(w.group)].some(_=>String(_??"").toLowerCase().includes(m))||(j.has(w.group)||j.set(w.group,[]),j.get(w.group).push(w)));return[...j]},[a,o,p,c,t]),S=m=>{i(m),d({}),v(!1)},R=(m,j)=>{d(w=>({...w,[m.key]:j})),f.current?.planet.set({[m.key]:j})},k=m=>{d(({[m.key]:j,...w})=>w),f.current?.planet.set({[m.key]:m.default})},E=()=>{const m={};for(const j of Object.keys(c))m[j]=B[j].default;f.current?.planet.set(m),d({})},C=[...b.options.type?[["type",`'${b.options.type}'`]]:[],...Object.entries(c).map(([m,j])=>[m,On(j,B[m].type)])];"seed"in c||C.push(["seed","42"]);const x=Object.keys(c).length,P=h.useMemo(()=>({...b.options,seed:42}),[b]);return s.jsxs("div",{className:"docs-params",children:[s.jsxs("header",{className:"docs-page-head",children:[s.jsx("span",{className:"docs-eyebrow",children:u("Reference")}),s.jsx("h1",{children:u("Parameters")}),s.jsx("p",{children:u("Every parameter a Planet accepts, with its type, default and range. Move a control to change the live planet; the code on the right reproduces it.")})]}),s.jsxs("div",{className:"docs-params-toolbar",children:[s.jsxs("div",{className:"docs-segmented has-slider",role:"tablist","aria-label":u("Body type"),children:[s.jsx(Ae,{}),rn.map(({id:m,label:j,icon:w})=>s.jsxs("button",{type:"button",role:"tab","aria-selected":a===m,className:a===m?"active":"",onClick:()=>S(m),children:[s.jsx(w,{size:13,"aria-hidden":!0})," ",u(j)]},m))]}),s.jsxs("label",{className:"docs-filter",children:[s.jsx(pn,{size:14,"aria-hidden":!0}),s.jsx("input",{type:"search",value:o,onChange:m=>l(m.target.value),placeholder:u("Filter parameters…"),"aria-label":u("Filter parameters")})]}),s.jsxs("label",{className:"docs-check",children:[s.jsx("input",{type:"checkbox",checked:p,onChange:m=>v(m.target.checked),disabled:!x&&!p}),u("Changed only")]})]}),s.jsxs("div",{className:"docs-params-layout",children:[s.jsxs("div",{className:"docs-params-list",ref:y,children:[g.length===0&&s.jsx("p",{className:"docs-empty",children:u("No parameter matches this filter.")}),g.map(([m,j])=>s.jsxs("section",{className:"docs-param-group",children:[s.jsx("h2",{children:u(m)}),j.map(w=>{const _=w.key in c,X=_?c[w.key]:w.default;return s.jsxs("article",{id:`param-${w.key}`,className:`docs-param${_?" edited":""}`,children:[s.jsxs("div",{className:"docs-param-info",children:[s.jsxs("div",{className:"docs-param-name",children:[s.jsx("code",{children:w.key}),w.label!==w.key&&s.jsx("span",{children:u(w.label)}),w.structural&&s.jsx("em",{title:u("Changing it rebuilds the terrain mesh"),children:u("rebuild")})]}),s.jsx("p",{children:u(w.description)}),s.jsxs("dl",{children:[s.jsxs("div",{children:[s.jsx("dt",{children:u("Type")}),s.jsx("dd",{children:w.type})]}),s.jsxs("div",{children:[s.jsx("dt",{children:u("Default")}),s.jsxs("dd",{children:[w.type==="color"&&s.jsx("i",{className:"docs-swatch",style:{background:fe(w.default)},"aria-hidden":!0}),Xa(w)]})]}),Number.isFinite(w.min)&&s.jsxs("div",{children:[s.jsx("dt",{children:u("Range")}),s.jsxs("dd",{children:[w.min," – ",w.max]})]})]})]}),s.jsxs("div",{className:"docs-param-control",children:[s.jsx(es,{entry:w,value:X,onChange:ee=>R(w,ee)}),_&&s.jsx("button",{type:"button",className:"docs-icon-btn",onClick:()=>k(w),title:u("Reset to default"),"aria-label":u("Reset {0} to default",{0:w.key}),children:s.jsx(le,{size:13,"aria-hidden":!0})})]})]},w.key)})]},m))]}),s.jsxs("aside",{className:"docs-params-preview",children:[s.jsx(Fe,{planet:P,onViewer:m=>{f.current=m,m&&m.planet.set(c)}}),s.jsxs("div",{className:"docs-preview-actions",children:[s.jsx("span",{children:x?u("{0} changed",{0:x}):u("Defaults")}),s.jsxs("div",{children:[s.jsxs("button",{type:"button",className:"docs-btn ghost",onClick:E,disabled:!x,children:[s.jsx(le,{size:13,"aria-hidden":!0})," ",u("Reset all")]}),s.jsxs("a",{className:"docs-btn ghost",href:Ke(Je(C)),children:[s.jsx(pe,{size:13,"aria-hidden":!0})," ",u("Playground")]}),e&&s.jsxs("button",{type:"button",className:"docs-btn",onClick:()=>e(u(b.label),{...b.options,seed:42,...c}),children:[s.jsx(Q,{size:13,"aria-hidden":!0})," ",u("Open in Studio")]})]})]}),s.jsx(W,{code:Gn(C),lang:"js"})]})]})]})}const ie=[{id:"terrestrial",label:"Terrestrial",icon:Be,table:rt},{id:"gas",label:"Gas giants",icon:De,table:it},{id:"star",label:"Stars",icon:ze,table:ot}],F=ie.flatMap(n=>Object.entries(n.table).map(([e,t])=>({name:e,kind:n.id,label:t.label,patch:t.patch??{}}))),Ce=42,Nn="procedural-planets:docs-preset-thumbs:v2",ts={terrestrial:.62,gas:.86,star:.8},oe=new Map((()=>{try{return Object.entries(JSON.parse(sessionStorage.getItem(Nn)??"{}"))}catch{return[]}})()),as=()=>{try{sessionStorage.setItem(Nn,JSON.stringify(Object.fromEntries(oe)))}catch{}};function ss(){const[,n]=h.useState(0);return h.useEffect(()=>{const e=F.filter(i=>!oe.has(i.name));if(!e.length)return;let t=!1;const r=document.createElement("div");r.className="docs-thumb-host",document.body.appendChild(r);let a=null;return(async()=>{try{a=new mn({container:r,planet:{preset:e[0].name,seed:Ce},controls:!1,autoStart:!1,pixelRatio:1});for(const i of e){if(t||(a.setPlanet({preset:i.name,seed:Ce}),a.camera.position.multiplyScalar(ts[i.kind]),a.camera.lookAt(0,0,0),await a.prepare(),t))break;const o=a.captureThumbnail(320,200);a.renderOnce();const l=await o;l&&(oe.set(i.name,l),as(),n(c=>c+1))}}catch{}a?.dispose(),a=null,r.remove()})(),()=>{t=!0}},[]),oe}function on(n){return Object.entries(n).filter(([e])=>B[e]&&B[e].type!=="color").slice(0,6)}function rs({source:n,ctx:e,anchor:t,onOpenInStudio:r}){O();const a=F.find(k=>k.name===t)??F[0],[i,o]=h.useState(a.name),[l,c]=h.useState(a.kind),[d,p]=h.useState(Ce),v=ss();h.useEffect(()=>{const k=F.find(E=>E.name===t);k&&(o(k.name),c(k.kind))},[t]);const f=h.useRef(null),y=k=>{o(k),f.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},b=F.find(k=>k.name===i),g=F.filter(k=>k.kind===l),S=h.useMemo(()=>({preset:i,seed:d}),[i,d]),R=Object.keys(b.patch).length;return s.jsxs("div",{className:"docs-presets",children:[s.jsxs("header",{className:"docs-page-head",children:[s.jsx("span",{className:"docs-eyebrow",children:u("Reference")}),s.jsx("h1",{children:u("Presets")}),s.jsx("p",{children:u("A preset is a named patch over the default parameters. Pick one, then override anything you like.")})]}),s.jsxs("div",{className:"docs-preset-stage",ref:f,children:[s.jsx(Fe,{planet:S}),s.jsxs("div",{className:"docs-preset-detail",children:[s.jsx("span",{className:"docs-eyebrow",children:u(ie.find(k=>k.id===b.kind).label)}),s.jsxs("h2",{children:[u(b.label)," ",s.jsx("code",{children:b.name})]}),s.jsx("p",{children:R?u("{0} parameters differ from the defaults.",{0:R}):u("The default parameters of this body type.")}),on(b.patch).length>0&&s.jsx("ul",{className:"docs-chips",children:on(b.patch).map(([k,E])=>s.jsx("li",{children:s.jsxs("code",{children:[k,": ",On(E,B[k].type)]})},k))}),s.jsx(W,{lang:"js",code:Gn([["preset",`'${b.name}'`],["seed",String(d)]])}),s.jsxs("div",{className:"docs-preview-actions",children:[s.jsxs("button",{type:"button",className:"docs-btn ghost",onClick:()=>p(Math.random()*1e5|0),children:[s.jsx(cn,{size:13,"aria-hidden":!0})," ",u("Random seed")]}),s.jsxs("a",{className:"docs-btn ghost",href:Ke(Je([["preset",`'${b.name}'`],["seed",String(d)]])),children:[s.jsx(pe,{size:13,"aria-hidden":!0})," ",u("Edit in Playground")]}),r&&s.jsxs("button",{type:"button",className:"docs-btn",onClick:()=>r(u(b.label),{preset:b.name,seed:d}),children:[s.jsx(Q,{size:13,"aria-hidden":!0})," ",u("Open in Studio")]})]})]})]}),s.jsxs("div",{className:"docs-segmented has-slider",role:"tablist","aria-label":u("Body type"),children:[s.jsx(Ae,{}),ie.map(({id:k,label:E,icon:C})=>s.jsxs("button",{type:"button",role:"tab","aria-selected":l===k,className:l===k?"active":"",onClick:()=>c(k),children:[s.jsx(C,{size:13,"aria-hidden":!0})," ",u(E)]},k))]}),s.jsx("div",{className:"docs-preset-grid",children:g.map(k=>{const E=ie.find(C=>C.id===k.kind).icon;return s.jsxs("button",{type:"button",className:`docs-preset-card${k.name===i?" active":""}`,"aria-pressed":k.name===i,onClick:()=>y(k.name),children:[s.jsx("span",{className:"docs-preset-thumb",children:v.has(k.name)?s.jsx("img",{src:v.get(k.name),alt:""}):s.jsx(E,{size:22,"aria-hidden":!0})}),s.jsx("strong",{children:u(k.label)}),s.jsx("code",{children:k.name})]},k.name)})}),s.jsx("section",{className:"docs-preset-table",children:s.jsx(Cn,{source:n,ctx:e,skipTitle:!0})})]})}const ae="  ";function is({value:n,onChange:e,onRun:t,label:r,errorLine:a}){const i=h.useRef(null),o=h.useRef(null),l=h.useRef(null),c=h.useMemo(()=>Ln(n,"js"),[n]),d=n.split(`
`).length,p=()=>{const y=i.current;o.current&&(o.current.style.transform=`translate(${-y.scrollLeft}px, ${-y.scrollTop}px)`),l.current&&(l.current.style.transform=`translateY(${-y.scrollTop}px)`)},v=(y,b,g,S,R=S)=>{const k=i.current;if(k.setSelectionRange(y,b),typeof document.execCommand=="function"&&document.execCommand("insertText",!1,g)){k.setSelectionRange(S,R);return}e(n.slice(0,y)+g+n.slice(b)),setTimeout(()=>i.current?.setSelectionRange(S,R),0)},f=y=>{const b=y.currentTarget,{selectionStart:g,selectionEnd:S}=b;if((y.ctrlKey||y.metaKey)&&y.key==="Enter"){y.preventDefault(),t?.();return}if(y.key==="Tab"){y.preventDefault();const R=n.lastIndexOf(`
`,g-1)+1;if(g===S&&!y.shiftKey){v(g,S,ae,g+ae.length);return}const E=n.slice(R,S).split(`
`),C=y.shiftKey?E.map(m=>m.replace(/^ {1,2}/,"")):E.map(m=>ae+m),x=C.join(`
`),P=C[0].length-E[0].length;v(R,S,x,Math.max(R,g+P),R+x.length);return}if(y.key==="Enter"&&!y.shiftKey&&!y.altKey){y.preventDefault();const R=n.lastIndexOf(`
`,g-1)+1,k=n.slice(R,g);let E=/^\s*/.exec(k)[0];/[{[(]\s*$/.test(k)&&(E+=ae);const C=`
${E}`;v(g,S,C,g+C.length)}};return s.jsxs("div",{className:"pg-editor",children:[s.jsx("div",{className:"pg-gutter","aria-hidden":!0,children:s.jsx("div",{ref:l,children:Array.from({length:d},(y,b)=>s.jsx("span",{className:a===b+1?"error":"",children:b+1},b))})}),s.jsxs("div",{className:"pg-code",children:[s.jsx("pre",{ref:o,"aria-hidden":!0,children:s.jsxs("code",{children:[c.map((y,b)=>y.type?s.jsx("span",{className:`hl-${y.type}`,children:y.text},b):y.text),`
`]})}),s.jsx("textarea",{ref:i,value:n,onChange:y=>e(y.target.value),onKeyDown:f,onScroll:p,spellCheck:!1,autoCapitalize:"off",autoComplete:"off",autoCorrect:"off",wrap:"off","aria-label":r})]})]})}const _n="procedural-planets:docs-playground:v1";function os(){try{return JSON.parse(localStorage.getItem(_n)??"null")}catch{return null}}function ls(n){try{localStorage.setItem(_n,JSON.stringify(n))}catch{}}function ds(){const n=Bn();if(n)return{code:n,template:null,shared:!0};const e=os();return e?.code?{code:e.code,template:e.template??null,shared:!1}:{code:Ee.code,template:Ee.id,shared:!1}}const ke=()=>Math.random().toString(36).slice(2);function us(){O();const[{code:n,template:e},t]=h.useState(ds),[r,a]=h.useState(()=>({code:n,token:ke()})),[i,o]=h.useState([]),[l,c]=h.useState("running"),[d,p]=h.useState(!1),v=h.useRef(null),f=h.useRef(null),y=h.useMemo(()=>_a(r.code,r.token),[r]),b=e?J.find(x=>x.id===e)?.code!==n:!0,g=h.useMemo(()=>{const x=[...i].reverse().find(m=>m.level==="error"),P=x&&/\(line (\d+)\)/.exec(x.text);return P?Number(P[1]):null},[i]);h.useEffect(()=>{const x=()=>{const P=Bn();P&&(t({code:P,template:null}),o([]),c("running"),a({code:P,token:ke()}))};return window.addEventListener("hashchange",x),()=>window.removeEventListener("hashchange",x)},[]),h.useEffect(()=>{const x=setTimeout(()=>ls({code:n,template:e}),400);return()=>clearTimeout(x)},[n,e]),h.useEffect(()=>{const x=P=>{if(P.source!==v.current?.contentWindow)return;const m=P.data;if(!m||m.__playground!==r.token)return;if(m.type==="ready"){c(w=>w==="error"?w:"ready");return}m.type==="error"&&c("error");const j=(Array.isArray(m.args)?m.args:[]).join(" ");o(w=>[...w.slice(-199),{level:m.type,text:j,id:`${Date.now()}-${w.length}`}])};return window.addEventListener("message",x),()=>window.removeEventListener("message",x)},[r.token]),h.useEffect(()=>{const x=f.current;x&&(x.scrollTop=x.scrollHeight)},[i]);const S=h.useCallback((x=n)=>{o([]),c("running"),a({code:x,token:ke()})},[n]),R=x=>{const P=J.find(m=>m.id===x);P&&(t({code:P.code,template:P.id}),S(P.code))},k=()=>R(e??Ee.id),E=async()=>{const x=`${window.location.origin}${window.location.pathname}#/docs/playground?code=${zn(n)}`;window.history.replaceState(null,"",x);try{await un(x),p(!0),setTimeout(()=>p(!1),1800)}catch{}},C=()=>{const x=new Blob([Ma(n)],{type:"text/html"}),P=URL.createObjectURL(x),m=document.createElement("a");m.href=P,m.download="procedural-planets.html",m.click(),setTimeout(()=>URL.revokeObjectURL(P),1e3)};return s.jsxs("div",{className:"pg",children:[s.jsxs("header",{className:"docs-page-head",children:[s.jsx("span",{className:"docs-eyebrow",children:u("Get started")}),s.jsx("h1",{children:u("Playground")}),s.jsx("p",{children:u("Edit the code and run it: it executes the published package in an isolated frame. Start from a template, then share a link or download a standalone page.")})]}),s.jsxs("div",{className:"pg-toolbar",children:[s.jsxs("label",{className:"pg-select",children:[s.jsx("span",{children:u("Template")}),s.jsxs("select",{value:e??"",onChange:x=>R(x.target.value),children:[!e&&s.jsx("option",{value:"",children:u("Custom code")}),J.map(x=>s.jsx("option",{value:x.id,children:u(x.title)},x.id))]})]}),e&&s.jsx("span",{className:"pg-template-desc",children:u(J.find(x=>x.id===e)?.description)}),s.jsxs("button",{type:"button",className:"docs-btn",onClick:()=>S(),title:"Ctrl+Enter",children:[s.jsx(Fn,{size:13,"aria-hidden":!0})," ",u("Run")," ",s.jsx("kbd",{children:"Ctrl ↵"})]}),s.jsxs("button",{type:"button",className:"docs-btn ghost",onClick:k,disabled:!b&&!!e,children:[s.jsx(le,{size:13,"aria-hidden":!0})," ",u("Reset")]}),s.jsx("span",{className:"pg-toolbar-spacer"}),s.jsxs("button",{type:"button",className:"docs-btn ghost",onClick:E,children:[d?s.jsx(dn,{size:13,"aria-hidden":!0}):s.jsx(gn,{size:13,"aria-hidden":!0})," ",d?u("Link copied"):u("Share")]}),s.jsxs("button",{type:"button",className:"docs-btn ghost",onClick:C,children:[s.jsx(Wn,{size:13,"aria-hidden":!0})," ",u("Download .html")]})]}),s.jsxs("div",{className:"pg-layout",children:[s.jsx(is,{value:n,onChange:x=>t(P=>({...P,code:x})),onRun:()=>S(),label:u("Playground code"),errorLine:g}),s.jsxs("div",{className:"pg-output",children:[s.jsxs("div",{className:"pg-frame",children:[s.jsx("iframe",{ref:v,title:u("Playground output"),sandbox:"allow-scripts",srcDoc:y},r.token),l==="running"&&s.jsxs("div",{className:"docs-live-status",children:[s.jsx(fn,{size:15,className:"docs-spin","aria-hidden":!0})," ",u("Running…")]})]}),s.jsxs("section",{className:"pg-console","aria-label":u("Console"),children:[s.jsxs("header",{children:[s.jsxs("span",{children:[s.jsx(pt,{size:13,"aria-hidden":!0})," ",u("Console")]}),s.jsxs("button",{type:"button",className:"docs-copy",onClick:()=>o([]),disabled:!i.length,children:[s.jsx(Vn,{size:12,"aria-hidden":!0})," ",s.jsx("span",{children:u("Clear")})]})]}),s.jsxs("div",{className:"pg-logs",ref:f,role:"log","aria-live":"polite",children:[i.length===0&&s.jsx("p",{className:"pg-log-empty",children:u("console.log() output appears here.")}),i.map(x=>s.jsx("pre",{className:`pg-log ${x.level}`,children:x.text},x.id))]})]}),s.jsxs("p",{className:"pg-note",children:[s.jsx(Kn,{size:13,"aria-hidden":!0})," ",u("Runs {0} from jsDelivr, sandboxed: the code cannot reach this site’s data.",{0:re.split("/npm/")[1]})]})]})]})]})}const cs=12;function ps(n){const e=[];for(const t of M){if(e.push({kind:"page",title:t.title,context:t.summary,href:q(t.id),terms:`${t.title} ${t.summary}`}),!t.source||t.component==="parameters")continue;const{source:r,reference:a}=An(t,n);for(const i of ge(r,a).headings)i.depth<2||i.depth>3||e.push({kind:"heading",title:i.text,context:t.title,href:q(t.id,i.id),terms:i.text})}for(const[t,r]of Object.entries(B))e.push({kind:"param",title:t,context:r.label!==t?r.label:r.group,href:q("parameters",t),terms:`${t} ${r.label} ${r.group}`,param:r});return e}function ms(n,e){const t=e.trim().toLowerCase();if(!t)return[];const r=[];for(const a of n){const i=a.title.toLowerCase(),o=`${a.terms} ${u(a.title)} ${u(a.context)} ${a.param?`${u(a.param.label)} ${u(a.param.group)}`:""}`.toLowerCase();let l=-1;i===t?l=0:i.startsWith(t)?l=1:i.includes(t)?l=2:o.includes(t)&&(l=3),l>=0&&r.push({item:a,score:l+(a.kind==="page"?-.5:a.kind==="param"?.6:0)})}return r.sort((a,i)=>a.score-i.score||a.item.title.length-i.item.title.length).slice(0,cs).map(a=>a.item)}function hs({page:n,open:e,onToggle:t}){const r=O(),[a,i]=h.useState(""),[o,l]=h.useState(0),c=h.useRef(null),d=h.useMemo(()=>ps(r),[r]),p=h.useMemo(()=>ms(d,a),[d,a,r]),v=We(n);h.useEffect(()=>{const g=S=>{const R=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName??"");((S.ctrlKey||S.metaKey)&&S.key.toLowerCase()==="k"||S.key==="/"&&!R)&&(S.preventDefault(),e||t(!0),c.current?.focus(),c.current?.select())};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[e,t]),h.useEffect(()=>{l(0)},[a]);const f=g=>{i(""),t(!1),window.location.hash=g.slice(1)},y=g=>{p.length&&(g.key==="ArrowDown"&&(g.preventDefault(),l(S=>(S+1)%p.length)),g.key==="ArrowUp"&&(g.preventDefault(),l(S=>(S-1+p.length)%p.length)),g.key==="Enter"&&(g.preventDefault(),f(p[o].href)),g.key==="Escape"&&i(""))},b={page:Xn,heading:dt,param:Yn};return s.jsxs("aside",{className:`docs-sidebar${e?" open":""}`,children:[s.jsxs("button",{type:"button",className:"docs-sidebar-toggle","aria-expanded":e,"aria-controls":"docs-sidebar-body",onClick:()=>t(!e),children:[s.jsx("span",{children:u(v?.title??"Documentation")}),s.jsx(Qn,{size:15,"aria-hidden":!0})]}),s.jsxs("div",{id:"docs-sidebar-body",className:"docs-sidebar-body",children:[s.jsxs("label",{className:"docs-search",children:[s.jsx(pn,{size:14,"aria-hidden":!0}),s.jsx("input",{ref:c,type:"search",value:a,onChange:g=>i(g.target.value),onKeyDown:y,placeholder:u("Search the docs"),"aria-label":u("Search the docs"),role:"combobox","aria-expanded":p.length>0,"aria-controls":"docs-search-results","aria-autocomplete":"list"}),s.jsx("kbd",{children:"Ctrl K"})]}),a.trim()?s.jsxs("ul",{id:"docs-search-results",className:"docs-results",role:"listbox",children:[p.length===0&&s.jsx("li",{className:"docs-results-empty",children:u("No result for “{0}”.",{0:a.trim()})}),p.map((g,S)=>{const R=b[g.kind];return s.jsx("li",{role:"option","aria-selected":S===o,children:s.jsxs("a",{href:g.href,className:S===o?"active":"",onMouseEnter:()=>l(S),onClick:k=>{k.preventDefault(),f(g.href)},children:[s.jsx(R,{size:13,"aria-hidden":!0}),s.jsxs("span",{children:[s.jsx("strong",{children:g.kind==="param"?g.title:u(g.title)}),s.jsx("small",{children:u(g.context)})]})]})},`${g.kind}-${g.href}`)})]}):s.jsx("nav",{className:"docs-nav","aria-label":u("Documentation"),children:qa.map(g=>s.jsxs("div",{className:"docs-nav-group",children:[s.jsx("h2",{className:"docs-nav-label",children:u(g.title)}),M.filter(S=>S.group===g.id).map(S=>s.jsx("a",{href:q(S.id),className:S.id===n?"active":"","aria-current":S.id===n?"page":void 0,onClick:()=>t(!1),children:u(S.title)},S.id))]},g.id))})]})]})}const ln=n=>n.filter(e=>e.depth===2||e.depth===3);function gs({items:n,active:e,page:t}){return O(),s.jsxs("aside",{className:"docs-outline",children:[s.jsx("h2",{className:"docs-outline-title",children:u("On this page")}),s.jsx("nav",{"aria-label":u("On this page"),children:n.map(r=>s.jsx("a",{href:q(t,r.id),className:`depth-${r.depth}${r.id===e?" active":""}`,children:r.text},r.id))})]})}function xs({onOpenInStudio:n}){const e=O(),t=h.useRef(null),[r,a]=h.useState(()=>ve()),[i,o]=h.useState(!1),[l,c]=h.useState(""),d=We(r.page),p=d.source&&!d.component,v=An(d,e),f=h.useMemo(()=>p?ge(v.source,v.reference).headings:[],[p,v.source,v.reference]),y=h.useMemo(()=>Ga(d.id),[d.id]),b=h.useCallback(()=>t.current?.closest(".lp-content-scroll")??null,[]);h.useEffect(()=>{const m=()=>a(ve());return window.addEventListener("hashchange",m),()=>window.removeEventListener("hashchange",m)},[]);const g=h.useCallback(m=>{const j=b();if(!j)return;const w=m&&t.current?.querySelector(`.docs-article [id="${CSS.escape(m)}"]`);w?w.scrollIntoView({block:"start"}):j.scrollTop=0},[b]);h.useEffect(()=>{d.component&&r.anchor||g(r.anchor)},[r,d,g]),h.useEffect(()=>{const m=b(),j=ln(f);if(!m||!j.length){c("");return}const w=()=>{const _=m.getBoundingClientRect().top+90;let X=j[0].id;for(const ee of j){const Ze=document.getElementById(ee.id);Ze&&Ze.getBoundingClientRect().top<=_&&(X=ee.id)}c(X)};return w(),m.addEventListener("scroll",w,{passive:!0}),()=>m.removeEventListener("scroll",w)},[f,b]);const S=m=>{const j=m.target.closest('a[href^="#/docs/"]');!j||j.getAttribute("href")!==window.location.hash||(m.preventDefault(),g(ve(j.getAttribute("href")).anchor))},R=ln(f),k=R.length>=2,E=M.indexOf(d),C=M[E-1],x=M[E+1];let P;return d.component==="overview"?P=s.jsx(Fa,{onOpenInStudio:n}):d.component==="examples"?P=s.jsx(Va,{}):d.component==="playground"?P=s.jsx(us,{}):d.component==="parameters"?P=s.jsx(ns,{anchor:r.anchor,onOpenInStudio:n}):d.component==="presets"?P=s.jsx(rs,{source:d.source,ctx:y,anchor:r.anchor,onOpenInStudio:n}):P=s.jsx(Cn,{source:v.source,reference:v.reference,ctx:y}),s.jsxs("div",{className:`docs${k?"":" docs--wide"}`,ref:t,onClick:S,children:[s.jsx(hs,{page:d.id,open:i,onToggle:o}),s.jsxs("article",{className:"docs-article",lang:p&&!v.translated?"en":void 0,children:[p&&!v.translated&&s.jsxs("p",{className:"docs-translation-note",lang:"fr",children:[s.jsx(ut,{size:14,"aria-hidden":!0})," ",u("This page is only available in English for now.")]}),P,s.jsxs("footer",{className:"docs-article-footer",children:[d.file&&s.jsxs("a",{className:"docs-edit",href:qn(p?v.file:d.file),target:"_blank",rel:"noopener noreferrer",children:[s.jsx(Jn,{size:14,"aria-hidden":!0})," ",u("Edit this page on GitHub")]}),s.jsxs("nav",{className:"docs-pager","aria-label":u("Previous and next pages"),children:[C?s.jsxs("a",{href:q(C.id),children:[s.jsxs("small",{children:[s.jsx(Zn,{size:12,"aria-hidden":!0})," ",u("Previous")]}),s.jsx("strong",{children:u(C.title)})]}):s.jsx("span",{}),x?s.jsxs("a",{href:q(x.id),className:"next",children:[s.jsxs("small",{children:[u("Next")," ",s.jsx(Se,{size:12,"aria-hidden":!0})]}),s.jsx("strong",{children:u(x.title)})]}):s.jsx("span",{})]})]})]},d.id),k&&s.jsx(gs,{items:R,active:l,page:d.id})]})}export{xs as default};
