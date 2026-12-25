fn main() {
    let ferry = String::from("Lake Spirit");
    for _ in 0..2 {
        announce(ferry);
    }
}

fn announce(name: String) {
    println!("Now boarding: {}", name);
}
