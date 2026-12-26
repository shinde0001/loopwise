fn first_word(text: &str) -> &str {
    match text.find(' ') {
        Some(i) => &text[..i],
        None => text,
    }
}

fn main() {
    let port = String::from("Reed Point");
    println!("{}", &port[0..4]);
    println!("{}", &port[5..]);
    println!("{} {}", first_word(&port), first_word("Stonehaven"));
}
