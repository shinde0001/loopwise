fn main() {
    let mut ports: Vec<u32> = Vec::new();
    println!("start: len {}, capacity {}", ports.len(), ports.capacity());
    let mut last = ports.capacity();
    for i in 1..=40 {
        ports.push(i);
        if ports.capacity() != last {
            last = ports.capacity();
            println!("after {:>2} pushes: capacity {}", i, last);
        }
    }
}
