fn port_of(line: &str) -> &str {
    match line.split_once(' ') {
        Some((_, port)) => port,
        None => line,
    }
}

fn main() {
    let line = String::from("08:15 Ash Bay");
    println!("{}", port_of(&line));
}
