fn main() {
    let ferry = String::from("Lake Spirit");
    show(&ferry);
    show("Swan");
}

fn show(name: &str) {
    println!("Ferry: {}", name);
}
