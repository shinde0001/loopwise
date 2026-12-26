fn total(fares: &[u32]) -> u32 {
    let mut sum = 0;
    for f in fares {
        sum += f;
    }
    sum
}

fn main() {
    let fares = vec![450, 600, 250, 900, 700];
    let morning = &fares[..2];
    let rest = &fares[2..];
    println!("{:?} {:?}", morning, rest);
    println!("{} {} {}", total(morning), total(rest), total(&fares));
}
