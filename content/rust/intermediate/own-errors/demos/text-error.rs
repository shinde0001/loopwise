fn fare_of(port: &str) -> Result<u32, String> {
    match port {
        "Ash Bay" => Ok(450),
        _ => Err(format!("No fare for {}", port)),
    }
}

fn main() {
    match fare_of("Atlantis") {
        Ok(cents) => println!("{} cents", cents),
        Err(text) => {
            if text.starts_with("no fare for") {
                println!("Show the list of ports");
            } else {
                println!("Something else went wrong: {}", text);
            }
        }
    }
}
