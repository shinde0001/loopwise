use std::thread;

fn main() {
    let fares = vec![40, 55, 30, 70, 25, 60, 15, 80, 45];
    let highs: Vec<u32> = thread::scope(|s| {
        let mut handles = Vec::new();
        for part in fares.chunks(3) {
            handles.push(s.spawn(move || *part.iter().max().unwrap()));
        }
        handles.into_iter().map(|h| h.join().unwrap()).collect()
    });
    println!("highest of each part: {:?}", highs);
    println!("highest of all: {}", highs.iter().max().unwrap());
}
