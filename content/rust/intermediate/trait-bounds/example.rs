fn largest<T: PartialOrd>(items: &Vec<T>) -> Option<&T> {
    if items.is_empty() {
        return None;
    }
    let mut best = &items[0];
    for item in items {
        if item > best {
            best = item;
        }
    }
    Some(best)
}

fn main() {
    let sales = vec![40, 95, 12];
    let ports = vec!["Old Mill", "Reed Point", "Ash Bay"];
    println!("{:?}", largest(&sales));
    println!("{:?}", largest(&ports));
}
