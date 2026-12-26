use std::fs::OpenOptions;

fn main() {
    match OpenOptions::new().append(true).open("log.txt") {
        Ok(_) => println!("opened"),
        Err(e) => println!("append alone: {:?}", e.kind()),
    }
    match OpenOptions::new().append(true).create(true).open("log.txt") {
        Ok(_) => println!("append and create: opened"),
        Err(e) => println!("append and create: {:?}", e.kind()),
    }
}
