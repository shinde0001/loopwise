use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut words = text.split_whitespace();
    let n: usize = words.next().unwrap().parse().unwrap();
    let parts: usize = words.next().unwrap().parse().unwrap();
    let mut y: Vec<f32> = Vec::new();
    for _ in 0..n {
        y.push(words.next().unwrap().parse().unwrap());
    }

    let mut total = 0.0;
    for part in 0..parts {
        let mut sum = 0.0;
        let mut trained = 0;
        for i in 0..n {
            if i % parts != part {
                sum += y[i];
                trained += 1;
            }
        }
        let p = sum / trained as f32;
        let mut misses = 0.0;
        let mut tested = 0;
        for i in 0..n {
            if i % parts == part {
                misses += (p - y[i]).abs();
                tested += 1;
            }
        }
        let loss = misses / tested as f32;
        println!("Part {}: {:.2}", part, loss);
        total += loss;
    }
    println!("Mean: {:.2}", total / parts as f32);
}
