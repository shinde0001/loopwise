fn main() {
    let name = String::from("Heron");
    let hand_over = || name;
    let first = hand_over();
    println!("{}", first);
}
