fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() {
        a
    } else {
        b
    }
}

fn main() {
    let morning = String::from("North Pier");
    let evening = String::from("Stonehaven");
    let port = longer(&morning, &evening);
    println!("{}", port);
}
