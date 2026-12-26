fn ferry_on(route: u32) -> Option<String> {
    match route {
        1 => Some(String::from("Swan")),
        2 => Some(String::from("Heron")),
        _ => None,
    }
}

fn seats_of(ferry: String) -> Option<u32> {
    if ferry == "Swan" {
        Some(120)
    } else {
        None
    }
}

fn main() {
    for route in vec![1, 2, 9] {
        let a = ferry_on(route).map(seats_of);
        let b = ferry_on(route).and_then(seats_of);
        println!("{:?} {:?}", a, b);
    }
}
