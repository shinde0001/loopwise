use std::thread;

fn main() {
    let mut fares = vec![40, 55, 30, 70, 25, 60];
    thread::scope(|s| {
        for part in fares.chunks_mut(2) {
            s.spawn(move || {
                for fare in part.iter_mut() {
                    *fare += 10;
                }
            });
        }
    });
    println!("{:?}", fares);
}
