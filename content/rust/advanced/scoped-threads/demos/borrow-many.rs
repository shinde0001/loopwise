use std::thread;

fn main() {
    let ports = vec!["North Pier", "Ash Bay", "Old Mill"];
    let fares = vec![40, 55, 30];
    let lines: Vec<String> = thread::scope(|s| {
        let mut handles = Vec::new();
        for i in 0..ports.len() {
            let ports = &ports;
            let fares = &fares;
            handles.push(s.spawn(move || format!("{}: {}", ports[i], fares[i])));
        }
        handles.into_iter().map(|handle| handle.join().unwrap()).collect()
    });
    for line in lines {
        println!("{}", line);
    }
    println!("{} ports are still in main", ports.len());
}
