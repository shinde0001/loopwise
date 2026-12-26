struct Weather {
    wind: u32,
}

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
    let week = vec![Weather { wind: 22 }, Weather { wind: 40 }];
    println!("{}", week[0].wind);
    largest(&week);
}
