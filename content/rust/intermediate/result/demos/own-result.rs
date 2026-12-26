fn fare_for(port: &str) -> Result<u32, String> {
    if port == "Ash Bay" {
        Ok(450)
    } else if port == "Old Mill" {
        Ok(600)
    } else {
        Err(format!("no fare for {}", port))
    }
}

fn main() {
    for port in vec!["Old Mill", "Atlantis"] {
        match fare_for(port) {
            Ok(cents) => println!("{}: {} cents", port, cents),
            Err(why) => println!("Error: {}", why),
        }
    }
}
