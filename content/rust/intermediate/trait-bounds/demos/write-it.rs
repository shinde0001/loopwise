use std::fmt::Display;

fn smallest<T>(items: &Vec<T>) -> Option<&T>
where
    T: PartialOrd,
{
    if items.is_empty() {
        return None;
    }
    let mut best = &items[0];
    for item in items {
        if item < best {
            best = item;
        }
    }
    Some(best)
}

fn show<T: Display>(label: &str, value: T) {
    println!("{}: {}", label, value);
}

fn main() {
    let fares = vec![450, 250, 900];
    match smallest(&fares) {
        Some(f) => show("Cheapest", f),
        None => println!("No fares"),
    }
}
