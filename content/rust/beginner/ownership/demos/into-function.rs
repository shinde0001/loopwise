fn main() {
    let ferry = String::from("Lake Spirit");
    announce(ferry);
    println!("Still here? {}", ferry);
}

fn announce(name: String) {
    println!("Now boarding: {}", name);
}
