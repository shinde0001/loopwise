use std::thread;

fn main() {
    let readings = vec![5u32, 9, 12, 7];
    let mut total = 0;
    thread::scope(|s| {
        s.spawn(|| {
            for r in &readings[..2] {
                total += r;
            }
        });
        s.spawn(|| {
            for r in &readings[2..] {
                total += r;
            }
        });
    });
    println!("{}", total);
}
