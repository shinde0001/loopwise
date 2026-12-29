fn main() {
    let line = "Maria Kovac,Ash Bay,evening,3";
    let kept: Vec<&str> = line.split(',').skip(1).collect();
    println!("read:   {}", line);
    println!("stored: {}", kept.join(","));
}
