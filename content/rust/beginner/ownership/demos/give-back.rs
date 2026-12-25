fn main() {
    let ferry = String::from("Lake Spirit");
    let ferry = announce(ferry);
    println!("Back in main: {}", ferry);
}

fn announce(name: String) -> String {
    println!("Now boarding: {}", name);
    name
}
