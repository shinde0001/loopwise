use std::collections::HashMap;
use std::io;

fn main() {
    let routes: usize = read_line().parse().unwrap();
    let mut next_to: HashMap<String, Vec<(String, u32)>> = HashMap::new();
    for _ in 0..routes {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        let minutes: u32 = parts[2].parse().unwrap();
        next_to.entry(String::from(parts[0])).or_default().push((String::from(parts[1]), minutes));
        next_to.entry(String::from(parts[1])).or_default().push((String::from(parts[0]), minutes));
    }
    let wish = read_line();
    let (from, to) = wish.split_once(',').unwrap();
    if from == to {
        println!("Minutes: 0");
    } else {
        let direct = next_to.get(from).and_then(|list| list.iter().find(|(name, _)| name == to));
        match direct {
            Some((_, minutes)) => println!("Minutes: {}", minutes),
            None => println!("No route"),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
