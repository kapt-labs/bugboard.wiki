### General informations

> BugHerd uses a sliding window to manage the number of API requests that can be made. You can make an average of 60 requests per minute, with bursts of up to 10 in quick succession. If you make more frequent API calls, a 429 error will be returned instead of the expected result.
>
> *&mdash; [BugHerd api](https://www.bugherd.com/api_v2)*

So those scripts are reaaaally slow if you have a lot of tasks.

----

### All scripts in one command

```bash
python3.7 manage.py updatebbdb --all
```

 * Will execute [script #1](#script-1) **without inserting tags in db**
 * Will execute [script #2](#script-2)
 * Will execute [script #3](#script-3)

----

### Script #1

```bash
python3.7 manage.py updatebbdb
```
 * Download member list,
 * Download active project list,
 * Download light task list,
 * Download assignee list,
 * Download tag list

### Script #2

```bash
python3.7 manage.py updatebbdb -t
```
 * Loop over local task list
   * Update dates, assignees, severity, ...
   * Delete closed tasks (from local db)
   * Get admin urls

### Script #3

```bash
python3.7 manage.py updatebbdb -c
```
 * Loop over local task list
   * Download comments