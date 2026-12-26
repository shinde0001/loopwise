use std::fmt::Display;

fn longest<T: Display>(items: &[T]) -> String {
    let mut best = String::new();
    for item in items {
        let text = item.to_string();
        if text.len() > best.len() {
            best = text;
        }
    }
    best
}

fn print_all(items: &[Box<dyn Display>]) {
    for item in items {
        println!("{}", item);
    }
}

fn main() {
    println!("{}", longest(&["Ash Bay", "Old Mill", "Reed Point"]));
    println!("{}", longest(&[450, 12, 7000]));
    let mixed: Vec<Box<dyn Display>> = vec![Box::new("Heron"), Box::new(80), Box::new('x')];
    print_all(&mixed);
}
