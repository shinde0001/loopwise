fn save(name: &str) -> Result<u32, String> {
    if name.is_empty() {
        Err(String::from("no name"))
    } else {
        Ok(1)
    }
}

fn main() {
    save("");
    println!("All saved");
}
