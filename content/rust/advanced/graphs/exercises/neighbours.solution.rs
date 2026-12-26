use std::collections::HashMap;
use std::io;

fn main() {
    let routes: usize = read_line().parse().unwrap();
    let mut next_to: HashMap<String, Vec<String>> = HashMap::new();
    for _ in 0..routes {
        let line = read_line();
        let (a, b) = line.split_once(',').unwrap();
        next_to.entry(String::from(a)).or_default().push(String::from(b));
        next_to.entry(String::from(b)).or_default().push(String::from(a));
    }
    let port = read_line();
    println!("Neighbours of {}:", port);
    match next_to.get_mut(&port) {
        Some(list) => {
            list.sort();
            list.dedup();
            for name in list.iter() {
                println!("{}", name);
            }
        }
        None => println!("none"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
