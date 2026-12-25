use std::io;

fn main() {
    let mut route = String::from("North Pier");
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    route.push_str(" -> ");
    route.push_str(line.trim());
    line.clear();
    io::stdin().read_line(&mut line).expect("could not read");
    route.push_str(" -> ");
    route.push_str(line.trim());
    println!("{}", route);
}
