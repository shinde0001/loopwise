fn main() {
    let y = [0, 1, 7, 7, 1, 0, 1, 7, 0, 1];
    let p = [0, 1, 7, 1, 1, 0, 7, 7, 0, 1];
    let mut right = 0;
    for i in 0..y.len() {
        if p[i] == y[i] {
            right += 1;
        } else {
            println!("picture {}: it is a {}, the answer was {}", i, y[i], p[i]);
        }
    }
    println!("{} of {} right, accuracy {:.2}", right, y.len(), right as f64 / y.len() as f64);
}
