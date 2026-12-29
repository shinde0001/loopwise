fn main() {
    let n = 12;
    let parts = 4;
    for part in 0..parts {
        let mut line = format!("round {}: ", part + 1);
        for i in 0..n {
            line.push(if i % parts == part { 'T' } else { '.' });
        }
        println!("{}", line);
    }
}
