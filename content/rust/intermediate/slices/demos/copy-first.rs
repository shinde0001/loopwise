fn total(fares: &Vec<u32>) -> u32 {
    let mut sum = 0;
    for f in fares {
        sum += f;
    }
    sum
}

fn main() {
    let fares = vec![450, 600, 250, 900, 700];
    let mut morning = Vec::new();
    for i in 0..2 {
        morning.push(fares[i]);
    }
    println!("{} {}", total(&morning), total(&fares));
}
