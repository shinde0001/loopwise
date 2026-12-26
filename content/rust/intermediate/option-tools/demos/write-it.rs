fn delay(ferry: &str) -> Option<u32> {
    if ferry == "Heron" {
        Some(15)
    } else {
        None
    }
}

fn main() {
    for ferry in vec!["Heron", "Swan"] {
        let minutes = match delay(ferry) {
            Some(m) => m,
            None => 0,
        };
        println!("{}: {} minutes late", ferry, minutes);
    }
}
