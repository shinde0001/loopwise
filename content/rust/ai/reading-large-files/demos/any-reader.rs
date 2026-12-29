use std::io::{self, BufRead, Cursor};

fn count_tickets<R: BufRead>(reader: R) -> io::Result<u32> {
    let mut total = 0;
    for line in reader.lines() {
        let line = line?;
        if let Some(part) = line.split(',').nth(2) {
            total += part.trim().parse::<u32>().unwrap_or(0);
        }
    }
    Ok(total)
}

fn main() -> io::Result<()> {
    let text = "1,North Pier,3\n1,Ash Bay,2\n2,Reed Point,5\n";
    println!("from a Cursor: {}", count_tickets(Cursor::new(text))?);
    println!("from bytes: {}", count_tickets(text.as_bytes())?);
    Ok(())
}
