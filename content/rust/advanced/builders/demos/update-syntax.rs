struct Settings {
    language: String,
    font: u32,
    sound: bool,
}

impl Default for Settings {
    fn default() -> Settings {
        Settings { language: String::from("en"), font: 14, sound: true }
    }
}

fn main() {
    let plain = Settings::default();
    let big = Settings { font: 20, ..Default::default() };
    println!("{} {} {}", plain.language, plain.font, plain.sound);
    println!("{} {} {}", big.language, big.font, big.sound);
}
