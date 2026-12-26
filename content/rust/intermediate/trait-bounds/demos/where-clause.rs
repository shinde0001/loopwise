use std::fmt::Display;

fn print_largest<T>(label: &str, items: &Vec<T>)
where
    T: PartialOrd + Display,
{
    let mut best = &items[0];
    for item in items {
        if item > best {
            best = item;
        }
    }
    println!("{}: {}", label, best);
}

fn main() {
    print_largest("Most tickets", &vec![40, 95, 12]);
}
