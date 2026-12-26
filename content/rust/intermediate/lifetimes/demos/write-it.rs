fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() {
        a
    } else {
        b
    }
}

fn main() {
    let a = String::from("Old Mill");
    let b = String::from("Stonehaven");
    println!("{}", longer(&a, &b));
}
