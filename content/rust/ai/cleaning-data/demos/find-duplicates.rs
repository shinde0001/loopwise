use std::collections::BTreeSet;

fn main() {
    let lines = ["1,Ash Bay,120", "1,Old Mill,95", "1,Ash Bay,120", "2,Ash Bay,100"];
    let mut seen = BTreeSet::new();
    for line in lines {
        let is_new = seen.insert(line);
        println!("{} -> {}", line, if is_new { "new" } else { "duplicate" });
    }
    println!("different lines: {}", seen.len());
}
