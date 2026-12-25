fn main() {
    let first = "North Pier";
    let second = "Old Mill";
    let last = "Reed Point";
    let mut route = String::from(first);
    route.push_str(" -> ");
    route.push_str(second);
    route.push_str(" -> ");
    route.push_str(last);
    println!("{}", route);
    println!("Length: {}", route.len());
}
