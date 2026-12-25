fn main() {
    let ferry = String::from("Lake Spirit");
    for stop in 1..=3 {
        announce(&ferry, stop);
    }
}

fn announce(name: &String, stop: u32) {
    println!("Stop {}: {}", stop, name);
}
