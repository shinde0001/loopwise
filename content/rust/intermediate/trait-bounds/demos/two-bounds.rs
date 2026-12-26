use std::fmt::Display;

fn print_largest<T: PartialOrd + Display>(label: &str, items: &Vec<T>) {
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
    print_largest("Deepest", &vec![4.5, 12.25, 7.0]);
    print_largest("Last port", &vec!["Old Mill", "Reed Point"]);
}
