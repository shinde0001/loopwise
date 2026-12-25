use std::io;

fn main() {
    let first = read_name();
    let second = read_name();
    if is_longer(&first, &second) {
        println!("{} is longer", first);
    } else if is_longer(&second, &first) {
        println!("{} is longer", second);
    } else {
        println!("{} and {} are equally long", first, second);
    }
}

fn read_name() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

fn is_longer(a: &String, b: &String) -> bool {
    a.len() > b.len()
}
