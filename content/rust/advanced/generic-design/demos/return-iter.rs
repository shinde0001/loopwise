fn evens(limit: u32) -> impl Iterator<Item = u32> {
    (0..limit).filter(|n| n % 2 == 0)
}

fn names(all: bool) -> Box<dyn Iterator<Item = String>> {
    if all {
        Box::new(vec![String::from("all ports")].into_iter())
    } else {
        Box::new((1..=2).map(|n| format!("port {}", n)))
    }
}

fn main() {
    let list: Vec<u32> = evens(7).collect();
    println!("{:?}", list);
    for name in names(true) {
        println!("{}", name);
    }
    for name in names(false) {
        println!("{}", name);
    }
}
